// Extrai o texto de um PDF a duas colunas (Diário da República, 1.ª série): em cada página, a coluna da esquerda e
// depois a da direita. O PDFKit, sozinho, mistura as colunas nas mudanças de página.
//
// Uso (macOS):
//   swiftc -O scripts/pdf-columns.swift -o /tmp/pdf-columns
//   /tmp/pdf-columns ficheiro.pdf [margem_superior_em_pontos] > saida.txt
import Foundation
import PDFKit

let url = URL(fileURLWithPath: CommandLine.arguments[1])
let topMargin = CommandLine.arguments.count > 2 ? Double(CommandLine.arguments[2])! : 0
guard let doc = PDFDocument(url: url) else {
    fputs("Não foi possível abrir o PDF\n", stderr)
    exit(1)
}
for index in 0..<doc.pageCount {
    guard let page = doc.page(at: index) else { continue }
    let box = page.bounds(for: .mediaBox)
    let half = box.width / 2
    for x in [box.minX, box.minX + half] {
        let rect = CGRect(x: x, y: box.minY, width: half, height: box.height - topMargin)
        print(page.selection(for: rect)?.string ?? "")
    }
}
