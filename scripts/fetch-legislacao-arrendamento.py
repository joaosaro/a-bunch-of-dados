"""Download every version of every article of the Portuguese urban lease law (lei-das-rendas).

Usage: python3 -I scripts/fetch-legislacao-arrendamento.py [--cache DIR]

Standard library only. With --cache, pages are read from (and written to) DIR, so the site is hit once.
The script waits between requests: the source is a public prosecutor's website, not an API.

Source: Procuradoria-Geral Distrital de Lisboa (PGDL), «Legislação», consolidated texts with the list of
amending diplomas and the text of each previous version of each article (pgdlisboa.pt/leis). PGDL is not the
official journal. The key provisions are cross-checked against the text of Proposta de Lei 103/XVII (AR)
and the norms quoted in Constitutional Court ruling 499/2026; the Diário da República site only renders with JavaScript.

Diplomas covered (PGDL nid):
- Código Civil (775), articles 1022.º–1120.º: lease in general and urban lease (the 1966 text, the articles
  revoked in 1990 and brought back in 2006, and their later wording).
- RAU, Decreto-Lei n.º 321-B/90 (796): the urban lease regime from 1990 to 2006.
- NRAU, Lei n.º 6/2006 (691): the 2006 regime, including the transition of old contracts.
- Lei n.º 56/2023 (3709), «Mais Habitação».
- Decreto-Lei n.º 157/2006 (912): works in leased buildings.

Output:
- data/lei-das-rendas/artigos.json: one record per article, with every version, the diploma that wrote it
  and the text.
"""

import html
import json
import re
import sys
import time
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "data" / "lei-das-rendas" / "artigos.json"
CONSULTED = "2026-11-14"
BASE = "https://www.pgdlisboa.pt/leis/"
PAUSE = 0.6  # segundos entre pedidos (só quando não há cache)

# nid PGDL → (nome, primeiro artigo, último artigo); None = todos os artigos.
HOSTS = {
    775: ("Código Civil", 1022, 1120),
    796: ("RAU (DL n.º 321-B/90)", None, None),
    691: ("NRAU (Lei n.º 6/2006)", None, None),
    3709: ("Lei n.º 56/2023 (Mais Habitação)", None, None),
    912: ("DL n.º 157/2006 (obras em prédios arrendados)", None, None),
}
# Páginas do Código Civil onde estão os artigos 1022.º–1120.º (100 artigos por página no PGDL).
CC_PAGES = range(11, 14)


def fetch(url, cache, name):
    path = Path(cache) / name if cache else None
    if path and path.exists():
        return path.read_bytes()
    request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (a-bunch-of-dados; investigação)"})
    for attempt in range(4):
        try:
            body = urllib.request.urlopen(request, timeout=90).read()
            break
        except OSError:
            if attempt == 3:
                raise
            time.sleep(5 * (attempt + 1))
    time.sleep(PAUSE)
    if path:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(body)
    return body


def clean(fragment):
    text = re.sub(r"(?i)<br\s*/?>", "\n", fragment)
    text = html.unescape(re.sub(r"<[^>]+>", "", text))
    lines = [re.sub(r"[ \t\r\xa0]+", " ", line).strip() for line in text.split("\n")]
    return "\n".join(line for line in lines if line)


def article_number(label):
    """'Artigo 1097.º-A' → (1097, 'A'); 'Artigo 15.º-EA' → (15, 'EA')."""
    match = re.search(r"Artigo\s+(\d+)\.?º?(?:\s*-\s*([A-Z]+))?", label, re.I)
    if not match:
        return None, ""
    return int(match.group(1)), match.group(2) or ""


HEADER = re.compile(r'color:#d74600;[^>]*>(?:&nbsp;|\s)*(Artigo[^<]*)<br>(.*?)</td>', re.S | re.I)


def parse_consolidated(page):
    """Split a consolidated PGDL page into article blocks."""
    text = page.decode("latin-1")
    headers = list(HEADER.finditer(text))
    articles = []
    for index, header in enumerate(headers):
        end = headers[index + 1].start() if index + 1 < len(headers) else len(text)
        block = text[header.end():end]
        id_match = re.search(r"div_cria_anotacao_(\w+)", block)
        body = re.search(r"<td valign=top colspan=4 class=txt_base_n_l>(.*?)</td>", block, re.S)
        amended = re.findall(r"href=lei_mostra_articulado\.php\?nid=(\d+)[^>]*>([^<]+)</a>", block.split("Consultar vers")[0])
        versions = re.findall(r"href=(lei_busca_art_velho\.php\?[^ >]+)>(\d+)ª versão:(?:&nbsp;|\s)*([^<]+)</a>", block)
        number, suffix = article_number(header.group(1))
        articles.append(
            {
                "id": id_match.group(1) if id_match else None,
                "label": clean(header.group(1)),
                "number": number,
                "suffix": suffix,
                "heading": clean(header.group(2)),
                "text": clean(body.group(1)) if body else "",
                "amended_by": [{"nid": int(nid), "diploma": clean(name)} for nid, name in amended],
                "old_versions": [
                    {"n": int(n), "diploma": clean(name), "url": html.unescape(url)} for url, n, name in versions
                ],
            }
        )
    return articles


def parse_old_version(page):
    text = page.decode("latin-1")
    block = re.search(r"margin-left:10px;text-align:left;color=#000000[^>]*>(.*?)</div>", text, re.S)
    by = re.search(r"Redac[çc][ãa]o dada pelo seguinte diploma:(?:&nbsp;|\s)*<a[^>]*>([^<]+)</a>", text)
    return {
        "text": clean(block.group(1)) if block else "",
        "written_by": clean(by.group(1)) if by else None,
    }


# RAU: o PGDL guarda o regime inteiro num único «artigo» (o anexo do DL n.º 321-B/90), com 11 versões.
RAU_NID = 796
RAU_ANNEX = "796X0001"
RAU_VERSIONS = [
    "DL n.º 321-B/90, de 15/10",
    "Declaração de 30/11 de 1990",
    "DL n.º 278/93, de 10/08",
    "Lei n.º 13/94, de 11/05",
    "DL n.º 163/95, de 13/07",
    "DL n.º 257/95, de 30/09",
    "Lei n.º 135/99, de 28/08",
    "DL n.º 64-A/2000, de 22/04",
    "DL n.º 329-B/2000, de 22/12",
    "Lei n.º 6/2001, de 11/05",
    "Lei n.º 7/2001, de 11/05",
]
RAU_REVOKED_BY = "Lei n.º 6/2006, de 27/02"
RAU_ARTICLE = re.compile(r"(?m)^Artigo\s+(\d+)\.?º(?:\s*-\s*([A-Z]+))?\s*$")


def split_rau(text):
    """Split the RAU annex into {(number, suffix): (heading, text)}."""
    marks = list(RAU_ARTICLE.finditer(text))
    articles = {}
    for index, mark in enumerate(marks):
        end = marks[index + 1].start() if index + 1 < len(marks) else len(text)
        lines = text[mark.end():end].strip().split("\n")
        # Títulos de capítulo/secção no fim do bloco pertencem ao artigo seguinte.
        while lines and re.match(r"^(CAPÍTULO|SECÇÃO|SUBSECÇÃO|DIVISÃO|SUBDIVISÃO)\b", lines[-1]):
            lines.pop()
        while len(lines) >= 2 and re.match(r"^(CAPÍTULO|SECÇÃO|SUBSECÇÃO|DIVISÃO|SUBDIVISÃO)\b", lines[-2]):
            lines = lines[:-2]
        heading, body = (lines[0], "\n".join(lines[1:])) if lines else ("", "")
        articles[(int(mark.group(1)), mark.group(2) or "")] = (heading, body)
    return articles


def rau_records(cache):
    versions = []
    for n, diploma in enumerate(RAU_VERSIONS, start=1):
        url = f"{BASE}lei_busca_art_velho.php?nid={RAU_NID}&artigonum={RAU_ANNEX}&n_versao={n}&so_miolo="
        parsed = parse_old_version(fetch(url, cache, f"pgdl-{RAU_NID}-{RAU_ANNEX}-v{n}.html"))
        versions.append((diploma, split_rau(parsed["text"])))
    keys = sorted({key for _, articles in versions for key in articles})
    records = []
    for number, suffix in keys:
        history = []
        for diploma, articles in versions:
            if (number, suffix) not in articles:
                continue
            heading, body = articles[(number, suffix)]
            if history and re.sub(r"\s+", " ", history[-1]["text"]) == re.sub(r"\s+", " ", body):
                continue
            history.append({"n": len(history) + 1, "diploma": diploma, "text": body, "heading": heading})
        history.append({"n": len(history) + 1, "diploma": RAU_REVOKED_BY, "text": "(Revogado.)", "current": True})
        label = f"Artigo {number}.º" + (f"-{suffix}" if suffix else "")
        records.append(
            {
                "host": HOSTS[RAU_NID][0],
                "host_nid": RAU_NID,
                "id": f"{RAU_ANNEX}-{number}{suffix}",
                "label": label,
                "number": number,
                "suffix": suffix,
                "heading": history[-2]["heading"],
                "amended_by": [{"nid": None, "diploma": v["diploma"]} for v in history[1:]],
                "versions": [{k: v for k, v in item.items() if k != "heading"} for item in history],
            }
        )
    return records


def page_urls(nid):
    if nid == 775:
        for page in CC_PAGES:
            yield page, f"{BASE}lei_mostra_articulado.php?ficha={(page - 1) * 100 + 1}&artigo_id=&nid={nid}&pagina={page}&tabela=leis&nversao=&so_miolo="
        return
    yield 1, f"{BASE}lei_mostra_articulado.php?nid={nid}&tabela=leis&ficha=1&pagina=1&so_miolo="


def main():
    cache = sys.argv[sys.argv.index("--cache") + 1] if "--cache" in sys.argv else None
    records = []
    for nid, (host, first, last) in HOSTS.items():
        if nid == RAU_NID:
            records.extend(rau_records(cache))
            print(f"{host}: {sum(1 for r in records if r['host_nid'] == nid)} artigos", file=sys.stderr)
            continue
        pages = list(page_urls(nid))
        seen_pages = set()
        while pages:
            page_number, url = pages.pop(0)
            seen_pages.add(page_number)
            body = fetch(url, cache, f"pgdl-{nid}-p{page_number}.html")
            if nid != 775:
                # Diplomas mais longos têm várias páginas: segue as ligações «pagina=N».
                for extra in sorted({int(p) for p in re.findall(rf"nid={nid}&pagina=(\d+)", body.decode("latin-1"))}
                                    | {int(p) for p in re.findall(rf"pagina=(\d+)&tabela=leis[^\"']*nid={nid}", body.decode("latin-1"))}):
                    if extra not in seen_pages and all(extra != p for p, _ in pages):
                        pages.append((extra, f"{BASE}lei_mostra_articulado.php?ficha={(extra - 1) * 100 + 1}&artigo_id=&nid={nid}&pagina={extra}&tabela=leis&nversao=&so_miolo="))
            for article in parse_consolidated(body):
                if first is not None and (article["number"] is None or not first <= article["number"] <= last):
                    continue
                if any(r["host_nid"] == nid and r["id"] == article["id"] for r in records):
                    continue
                versions = []
                for old in article["old_versions"]:
                    name = f"pgdl-{nid}-{article['id']}-v{old['n']}.html"
                    parsed = parse_old_version(fetch(BASE + old["url"], cache, name))
                    versions.append({"n": old["n"], "diploma": old["diploma"], "text": parsed["text"]})
                current_by = article["amended_by"][-1]["diploma"] if article["amended_by"] else None
                versions.append({"n": len(versions) + 1, "diploma": current_by, "text": article["text"], "current": True})
                records.append(
                    {
                        "host": host,
                        "host_nid": nid,
                        "id": article["id"],
                        "label": article["label"],
                        "number": article["number"],
                        "suffix": article["suffix"],
                        "heading": article["heading"],
                        "amended_by": article["amended_by"],
                        "versions": versions,
                    }
                )
        print(f"{host}: {sum(1 for r in records if r['host_nid'] == nid)} artigos", file=sys.stderr)

    OUT.parent.mkdir(parents=True, exist_ok=True)
    payload = {
        "source": "Procuradoria-Geral Distrital de Lisboa, Legislação (pgdlisboa.pt/leis), textos consolidados e versões anteriores",
        "consulted": CONSULTED,
        "articles": records,
    }
    OUT.write_text(json.dumps(payload, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"{OUT.relative_to(ROOT)}: {len(records)} artigos", file=sys.stderr)


if __name__ == "__main__":
    main()
