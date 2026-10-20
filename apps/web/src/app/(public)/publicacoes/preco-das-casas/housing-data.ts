// Gerado a partir das APIs do INE e do BIS, consultadas em 20 de outubro de 2026.
// Não editar à mão: os valores reais dependem do IPC do INE (base 2025).
import type { BankValuationDatum, LongPriceIndexDatum, MedianSaleDatum, TransactionsYearDatum } from '@/lib/housing/types'

/** BIS, preços residenciais selecionados, Portugal (2010 = 100). Real: deflacionado com o IPC do INE. */
export const longPriceIndex: readonly LongPriceIndexDatum[] = [
  {
    "quarter": "1988-Q1",
    "date": "1988-01-01",
    "nominal": 35.67,
    "real": 98.11,
    "basis": "oferta"
  },
  {
    "quarter": "1988-Q2",
    "date": "1988-04-01",
    "nominal": 37.06,
    "real": 100.3,
    "basis": "oferta"
  },
  {
    "quarter": "1988-Q3",
    "date": "1988-07-01",
    "nominal": 38.82,
    "real": 102.58,
    "basis": "oferta"
  },
  {
    "quarter": "1988-Q4",
    "date": "1988-10-01",
    "nominal": 40.76,
    "real": 104.27,
    "basis": "oferta"
  },
  {
    "quarter": "1989-Q1",
    "date": "1989-01-01",
    "nominal": 42.34,
    "real": 103.89,
    "basis": "oferta"
  },
  {
    "quarter": "1989-Q2",
    "date": "1989-04-01",
    "nominal": 43.54,
    "real": 104.38,
    "basis": "oferta"
  },
  {
    "quarter": "1989-Q3",
    "date": "1989-07-01",
    "nominal": 46.41,
    "real": 108.46,
    "basis": "oferta"
  },
  {
    "quarter": "1989-Q4",
    "date": "1989-10-01",
    "nominal": 47.8,
    "real": 109.31,
    "basis": "oferta"
  },
  {
    "quarter": "1990-Q1",
    "date": "1990-01-01",
    "nominal": 49.19,
    "real": 106.89,
    "basis": "oferta"
  },
  {
    "quarter": "1990-Q2",
    "date": "1990-04-01",
    "nominal": 50.68,
    "real": 106.84,
    "basis": "oferta"
  },
  {
    "quarter": "1990-Q3",
    "date": "1990-07-01",
    "nominal": 52.62,
    "real": 108.4,
    "basis": "oferta"
  },
  {
    "quarter": "1990-Q4",
    "date": "1990-10-01",
    "nominal": 54.48,
    "real": 109.05,
    "basis": "oferta"
  },
  {
    "quarter": "1991-Q1",
    "date": "1991-01-01",
    "nominal": 58.18,
    "real": 111.68,
    "basis": "oferta"
  },
  {
    "quarter": "1991-Q2",
    "date": "1991-04-01",
    "nominal": 60.96,
    "real": 114.33,
    "basis": "oferta"
  },
  {
    "quarter": "1991-Q3",
    "date": "1991-07-01",
    "nominal": 62.91,
    "real": 116.07,
    "basis": "oferta"
  },
  {
    "quarter": "1991-Q4",
    "date": "1991-10-01",
    "nominal": 65.04,
    "real": 118.29,
    "basis": "oferta"
  },
  {
    "quarter": "1992-Q1",
    "date": "1992-01-01",
    "nominal": 67.91,
    "real": 119.41,
    "basis": "oferta"
  },
  {
    "quarter": "1992-Q2",
    "date": "1992-04-01",
    "nominal": 70.22,
    "real": 119.56,
    "basis": "oferta"
  },
  {
    "quarter": "1992-Q3",
    "date": "1992-07-01",
    "nominal": 69.95,
    "real": 117.57,
    "basis": "oferta"
  },
  {
    "quarter": "1992-Q4",
    "date": "1992-10-01",
    "nominal": 69.76,
    "real": 116.26,
    "basis": "oferta"
  },
  {
    "quarter": "1993-Q1",
    "date": "1993-01-01",
    "nominal": 69.85,
    "real": 113.63,
    "basis": "oferta"
  },
  {
    "quarter": "1993-Q2",
    "date": "1993-04-01",
    "nominal": 70.69,
    "real": 113.31,
    "basis": "oferta"
  },
  {
    "quarter": "1993-Q3",
    "date": "1993-07-01",
    "nominal": 70.32,
    "real": 111.32,
    "basis": "oferta"
  },
  {
    "quarter": "1993-Q4",
    "date": "1993-10-01",
    "nominal": 70.5,
    "real": 110.12,
    "basis": "oferta"
  },
  {
    "quarter": "1994-Q1",
    "date": "1994-01-01",
    "nominal": 71.24,
    "real": 109.04,
    "basis": "oferta"
  },
  {
    "quarter": "1994-Q2",
    "date": "1994-04-01",
    "nominal": 71.34,
    "real": 107.99,
    "basis": "oferta"
  },
  {
    "quarter": "1994-Q3",
    "date": "1994-07-01",
    "nominal": 72.17,
    "real": 108.72,
    "basis": "oferta"
  },
  {
    "quarter": "1994-Q4",
    "date": "1994-10-01",
    "nominal": 73.0,
    "real": 109.16,
    "basis": "oferta"
  },
  {
    "quarter": "1995-Q1",
    "date": "1995-01-01",
    "nominal": 73.0,
    "real": 106.76,
    "basis": "oferta"
  },
  {
    "quarter": "1995-Q2",
    "date": "1995-04-01",
    "nominal": 72.91,
    "real": 105.77,
    "basis": "oferta"
  },
  {
    "quarter": "1995-Q3",
    "date": "1995-07-01",
    "nominal": 73.0,
    "real": 105.71,
    "basis": "oferta"
  },
  {
    "quarter": "1995-Q4",
    "date": "1995-10-01",
    "nominal": 73.28,
    "real": 105.5,
    "basis": "oferta"
  },
  {
    "quarter": "1996-Q1",
    "date": "1996-01-01",
    "nominal": 73.56,
    "real": 104.92,
    "basis": "oferta"
  },
  {
    "quarter": "1996-Q2",
    "date": "1996-04-01",
    "nominal": 74.21,
    "real": 104.3,
    "basis": "oferta"
  },
  {
    "quarter": "1996-Q3",
    "date": "1996-07-01",
    "nominal": 74.3,
    "real": 103.98,
    "basis": "oferta"
  },
  {
    "quarter": "1996-Q4",
    "date": "1996-10-01",
    "nominal": 74.76,
    "real": 104.44,
    "basis": "oferta"
  },
  {
    "quarter": "1997-Q1",
    "date": "1997-01-01",
    "nominal": 75.51,
    "real": 104.58,
    "basis": "oferta"
  },
  {
    "quarter": "1997-Q2",
    "date": "1997-04-01",
    "nominal": 76.25,
    "real": 104.96,
    "basis": "oferta"
  },
  {
    "quarter": "1997-Q3",
    "date": "1997-07-01",
    "nominal": 77.54,
    "real": 106.37,
    "basis": "oferta"
  },
  {
    "quarter": "1997-Q4",
    "date": "1997-10-01",
    "nominal": 78.38,
    "real": 107.07,
    "basis": "oferta"
  },
  {
    "quarter": "1998-Q1",
    "date": "1998-01-01",
    "nominal": 78.66,
    "real": 106.93,
    "basis": "oferta"
  },
  {
    "quarter": "1998-Q2",
    "date": "1998-04-01",
    "nominal": 79.67,
    "real": 106.89,
    "basis": "oferta"
  },
  {
    "quarter": "1998-Q3",
    "date": "1998-07-01",
    "nominal": 80.79,
    "real": 107.87,
    "basis": "oferta"
  },
  {
    "quarter": "1998-Q4",
    "date": "1998-10-01",
    "nominal": 82.27,
    "real": 109.05,
    "basis": "oferta"
  },
  {
    "quarter": "1999-Q1",
    "date": "1999-01-01",
    "nominal": 85.05,
    "real": 112.47,
    "basis": "oferta"
  },
  {
    "quarter": "1999-Q2",
    "date": "1999-04-01",
    "nominal": 86.62,
    "real": 113.35,
    "basis": "oferta"
  },
  {
    "quarter": "1999-Q3",
    "date": "1999-07-01",
    "nominal": 88.75,
    "real": 116.13,
    "basis": "oferta"
  },
  {
    "quarter": "1999-Q4",
    "date": "1999-10-01",
    "nominal": 89.77,
    "real": 116.67,
    "basis": "oferta"
  },
  {
    "quarter": "2000-Q1",
    "date": "2000-01-01",
    "nominal": 91.35,
    "real": 118.64,
    "basis": "oferta"
  },
  {
    "quarter": "2000-Q2",
    "date": "2000-04-01",
    "nominal": 93.66,
    "real": 119.57,
    "basis": "oferta"
  },
  {
    "quarter": "2000-Q3",
    "date": "2000-07-01",
    "nominal": 95.05,
    "real": 120.32,
    "basis": "oferta"
  },
  {
    "quarter": "2000-Q4",
    "date": "2000-10-01",
    "nominal": 97.37,
    "real": 122.02,
    "basis": "oferta"
  },
  {
    "quarter": "2001-Q1",
    "date": "2001-01-01",
    "nominal": 98.39,
    "real": 121.94,
    "basis": "oferta"
  },
  {
    "quarter": "2001-Q2",
    "date": "2001-04-01",
    "nominal": 99.59,
    "real": 121.55,
    "basis": "oferta"
  },
  {
    "quarter": "2001-Q3",
    "date": "2001-07-01",
    "nominal": 99.87,
    "real": 121.37,
    "basis": "oferta"
  },
  {
    "quarter": "2001-Q4",
    "date": "2001-10-01",
    "nominal": 99.87,
    "real": 120.4,
    "basis": "oferta"
  },
  {
    "quarter": "2002-Q1",
    "date": "2002-01-01",
    "nominal": 100.06,
    "real": 119.97,
    "basis": "oferta"
  },
  {
    "quarter": "2002-Q2",
    "date": "2002-04-01",
    "nominal": 100.24,
    "real": 118.31,
    "basis": "oferta"
  },
  {
    "quarter": "2002-Q3",
    "date": "2002-07-01",
    "nominal": 100.06,
    "real": 117.34,
    "basis": "oferta"
  },
  {
    "quarter": "2002-Q4",
    "date": "2002-10-01",
    "nominal": 100.06,
    "real": 115.99,
    "basis": "oferta"
  },
  {
    "quarter": "2003-Q1",
    "date": "2003-01-01",
    "nominal": 100.52,
    "real": 115.96,
    "basis": "oferta"
  },
  {
    "quarter": "2003-Q2",
    "date": "2003-04-01",
    "nominal": 101.17,
    "real": 115.34,
    "basis": "oferta"
  },
  {
    "quarter": "2003-Q3",
    "date": "2003-07-01",
    "nominal": 101.45,
    "real": 115.67,
    "basis": "oferta"
  },
  {
    "quarter": "2003-Q4",
    "date": "2003-10-01",
    "nominal": 101.54,
    "real": 114.75,
    "basis": "oferta"
  },
  {
    "quarter": "2004-Q1",
    "date": "2004-01-01",
    "nominal": 101.72,
    "real": 114.83,
    "basis": "oferta"
  },
  {
    "quarter": "2004-Q2",
    "date": "2004-04-01",
    "nominal": 101.72,
    "real": 113.17,
    "basis": "oferta"
  },
  {
    "quarter": "2004-Q3",
    "date": "2004-07-01",
    "nominal": 102.0,
    "real": 113.57,
    "basis": "oferta"
  },
  {
    "quarter": "2004-Q4",
    "date": "2004-10-01",
    "nominal": 102.0,
    "real": 112.59,
    "basis": "oferta"
  },
  {
    "quarter": "2005-Q1",
    "date": "2005-01-01",
    "nominal": 101.91,
    "real": 112.64,
    "basis": "oferta"
  },
  {
    "quarter": "2005-Q2",
    "date": "2005-04-01",
    "nominal": 103.48,
    "real": 113.04,
    "basis": "oferta"
  },
  {
    "quarter": "2005-Q3",
    "date": "2005-07-01",
    "nominal": 105.61,
    "real": 114.69,
    "basis": "oferta"
  },
  {
    "quarter": "2005-Q4",
    "date": "2005-10-01",
    "nominal": 105.71,
    "real": 113.71,
    "basis": "oferta"
  },
  {
    "quarter": "2006-Q1",
    "date": "2006-01-01",
    "nominal": 105.8,
    "real": 113.33,
    "basis": "oferta"
  },
  {
    "quarter": "2006-Q2",
    "date": "2006-04-01",
    "nominal": 106.45,
    "real": 112.12,
    "basis": "oferta"
  },
  {
    "quarter": "2006-Q3",
    "date": "2006-07-01",
    "nominal": 106.45,
    "real": 112.21,
    "basis": "oferta"
  },
  {
    "quarter": "2006-Q4",
    "date": "2006-10-01",
    "nominal": 106.63,
    "real": 111.89,
    "basis": "oferta"
  },
  {
    "quarter": "2007-Q1",
    "date": "2007-01-01",
    "nominal": 107.28,
    "real": 112.21,
    "basis": "oferta"
  },
  {
    "quarter": "2007-Q2",
    "date": "2007-04-01",
    "nominal": 106.91,
    "real": 109.81,
    "basis": "oferta"
  },
  {
    "quarter": "2007-Q3",
    "date": "2007-07-01",
    "nominal": 107.65,
    "real": 111.07,
    "basis": "oferta"
  },
  {
    "quarter": "2007-Q4",
    "date": "2007-10-01",
    "nominal": 105.71,
    "real": 108.02,
    "basis": "oferta"
  },
  {
    "quarter": "2008-Q1",
    "date": "2008-01-01",
    "nominal": 101.8,
    "real": 103.44,
    "basis": "transacao"
  },
  {
    "quarter": "2008-Q2",
    "date": "2008-04-01",
    "nominal": 102.1,
    "real": 101.94,
    "basis": "transacao"
  },
  {
    "quarter": "2008-Q3",
    "date": "2008-07-01",
    "nominal": 99.24,
    "real": 99.35,
    "basis": "transacao"
  },
  {
    "quarter": "2008-Q4",
    "date": "2008-10-01",
    "nominal": 97.55,
    "real": 98.2,
    "basis": "transacao"
  },
  {
    "quarter": "2009-Q1",
    "date": "2009-01-01",
    "nominal": 98.43,
    "real": 100.03,
    "basis": "transacao"
  },
  {
    "quarter": "2009-Q2",
    "date": "2009-04-01",
    "nominal": 99.34,
    "real": 100.3,
    "basis": "transacao"
  },
  {
    "quarter": "2009-Q3",
    "date": "2009-07-01",
    "nominal": 99.39,
    "real": 101.03,
    "basis": "transacao"
  },
  {
    "quarter": "2009-Q4",
    "date": "2009-10-01",
    "nominal": 99.78,
    "real": 101.16,
    "basis": "transacao"
  },
  {
    "quarter": "2010-Q1",
    "date": "2010-01-01",
    "nominal": 100.37,
    "real": 101.7,
    "basis": "transacao"
  },
  {
    "quarter": "2010-Q2",
    "date": "2010-04-01",
    "nominal": 100.74,
    "real": 100.72,
    "basis": "transacao"
  },
  {
    "quarter": "2010-Q3",
    "date": "2010-07-01",
    "nominal": 99.96,
    "real": 99.67,
    "basis": "transacao"
  },
  {
    "quarter": "2010-Q4",
    "date": "2010-10-01",
    "nominal": 98.92,
    "real": 97.95,
    "basis": "transacao"
  },
  {
    "quarter": "2011-Q1",
    "date": "2011-01-01",
    "nominal": 98.24,
    "real": 95.96,
    "basis": "transacao"
  },
  {
    "quarter": "2011-Q2",
    "date": "2011-04-01",
    "nominal": 96.12,
    "real": 92.62,
    "basis": "transacao"
  },
  {
    "quarter": "2011-Q3",
    "date": "2011-07-01",
    "nominal": 94.53,
    "real": 91.32,
    "basis": "transacao"
  },
  {
    "quarter": "2011-Q4",
    "date": "2011-10-01",
    "nominal": 91.53,
    "real": 87.21,
    "basis": "transacao"
  },
  {
    "quarter": "2012-Q1",
    "date": "2012-01-01",
    "nominal": 90.2,
    "real": 85.2,
    "basis": "transacao"
  },
  {
    "quarter": "2012-Q2",
    "date": "2012-04-01",
    "nominal": 88.16,
    "real": 82.63,
    "basis": "transacao"
  },
  {
    "quarter": "2012-Q3",
    "date": "2012-07-01",
    "nominal": 87.28,
    "real": 81.93,
    "basis": "transacao"
  },
  {
    "quarter": "2012-Q4",
    "date": "2012-10-01",
    "nominal": 87.84,
    "real": 82.08,
    "basis": "transacao"
  },
  {
    "quarter": "2013-Q1",
    "date": "2013-01-01",
    "nominal": 86.12,
    "real": 81.18,
    "basis": "transacao"
  },
  {
    "quarter": "2013-Q2",
    "date": "2013-04-01",
    "nominal": 85.92,
    "real": 80.03,
    "basis": "transacao"
  },
  {
    "quarter": "2013-Q3",
    "date": "2013-07-01",
    "nominal": 86.39,
    "real": 80.83,
    "basis": "transacao"
  },
  {
    "quarter": "2013-Q4",
    "date": "2013-10-01",
    "nominal": 88.41,
    "real": 82.66,
    "basis": "transacao"
  },
  {
    "quarter": "2014-Q1",
    "date": "2014-01-01",
    "nominal": 89.59,
    "real": 84.56,
    "basis": "transacao"
  },
  {
    "quarter": "2014-Q2",
    "date": "2014-04-01",
    "nominal": 91.01,
    "real": 85.06,
    "basis": "transacao"
  },
  {
    "quarter": "2014-Q3",
    "date": "2014-07-01",
    "nominal": 90.64,
    "real": 85.26,
    "basis": "transacao"
  },
  {
    "quarter": "2014-Q4",
    "date": "2014-10-01",
    "nominal": 90.35,
    "real": 84.57,
    "basis": "transacao"
  },
  {
    "quarter": "2015-Q1",
    "date": "2015-01-01",
    "nominal": 90.3,
    "real": 85.31,
    "basis": "transacao"
  },
  {
    "quarter": "2015-Q2",
    "date": "2015-04-01",
    "nominal": 93.69,
    "real": 86.93,
    "basis": "transacao"
  },
  {
    "quarter": "2015-Q3",
    "date": "2015-07-01",
    "nominal": 93.76,
    "real": 87.53,
    "basis": "transacao"
  },
  {
    "quarter": "2015-Q4",
    "date": "2015-10-01",
    "nominal": 94.87,
    "real": 88.31,
    "basis": "transacao"
  },
  {
    "quarter": "2016-Q1",
    "date": "2016-01-01",
    "nominal": 96.57,
    "real": 90.74,
    "basis": "transacao"
  },
  {
    "quarter": "2016-Q2",
    "date": "2016-04-01",
    "nominal": 99.59,
    "real": 91.99,
    "basis": "transacao"
  },
  {
    "quarter": "2016-Q3",
    "date": "2016-07-01",
    "nominal": 100.89,
    "real": 93.57,
    "basis": "transacao"
  },
  {
    "quarter": "2016-Q4",
    "date": "2016-10-01",
    "nominal": 102.07,
    "real": 94.28,
    "basis": "transacao"
  },
  {
    "quarter": "2017-Q1",
    "date": "2017-01-01",
    "nominal": 104.23,
    "real": 96.57,
    "basis": "transacao"
  },
  {
    "quarter": "2017-Q2",
    "date": "2017-04-01",
    "nominal": 107.6,
    "real": 97.98,
    "basis": "transacao"
  },
  {
    "quarter": "2017-Q3",
    "date": "2017-07-01",
    "nominal": 111.41,
    "real": 102.16,
    "basis": "transacao"
  },
  {
    "quarter": "2017-Q4",
    "date": "2017-10-01",
    "nominal": 112.76,
    "real": 102.65,
    "basis": "transacao"
  },
  {
    "quarter": "2018-Q1",
    "date": "2018-01-01",
    "nominal": 116.96,
    "real": 107.55,
    "basis": "transacao"
  },
  {
    "quarter": "2018-Q2",
    "date": "2018-04-01",
    "nominal": 119.69,
    "real": 107.93,
    "basis": "transacao"
  },
  {
    "quarter": "2018-Q3",
    "date": "2018-07-01",
    "nominal": 120.85,
    "real": 109.28,
    "basis": "transacao"
  },
  {
    "quarter": "2018-Q4",
    "date": "2018-10-01",
    "nominal": 123.28,
    "real": 111.3,
    "basis": "transacao"
  },
  {
    "quarter": "2019-Q1",
    "date": "2019-01-01",
    "nominal": 127.75,
    "real": 116.59,
    "basis": "transacao"
  },
  {
    "quarter": "2019-Q2",
    "date": "2019-04-01",
    "nominal": 131.02,
    "real": 117.52,
    "basis": "transacao"
  },
  {
    "quarter": "2019-Q3",
    "date": "2019-07-01",
    "nominal": 133.82,
    "real": 121.23,
    "basis": "transacao"
  },
  {
    "quarter": "2019-Q4",
    "date": "2019-10-01",
    "nominal": 136.06,
    "real": 122.53,
    "basis": "transacao"
  },
  {
    "quarter": "2020-Q1",
    "date": "2020-01-01",
    "nominal": 141.27,
    "real": 128.4,
    "basis": "transacao"
  },
  {
    "quarter": "2020-Q2",
    "date": "2020-04-01",
    "nominal": 143.75,
    "real": 129.3,
    "basis": "transacao"
  },
  {
    "quarter": "2020-Q3",
    "date": "2020-07-01",
    "nominal": 143.09,
    "real": 129.62,
    "basis": "transacao"
  },
  {
    "quarter": "2020-Q4",
    "date": "2020-10-01",
    "nominal": 146.88,
    "real": 132.5,
    "basis": "transacao"
  },
  {
    "quarter": "2021-Q1",
    "date": "2021-01-01",
    "nominal": 150.61,
    "real": 136.33,
    "basis": "transacao"
  },
  {
    "quarter": "2021-Q2",
    "date": "2021-04-01",
    "nominal": 155.01,
    "real": 138.36,
    "basis": "transacao"
  },
  {
    "quarter": "2021-Q3",
    "date": "2021-07-01",
    "nominal": 159.56,
    "real": 142.41,
    "basis": "transacao"
  },
  {
    "quarter": "2021-Q4",
    "date": "2021-10-01",
    "nominal": 163.91,
    "real": 144.42,
    "basis": "transacao"
  },
  {
    "quarter": "2022-Q1",
    "date": "2022-01-01",
    "nominal": 170.13,
    "real": 147.65,
    "basis": "transacao"
  },
  {
    "quarter": "2022-Q2",
    "date": "2022-04-01",
    "nominal": 175.41,
    "real": 145.0,
    "basis": "transacao"
  },
  {
    "quarter": "2022-Q3",
    "date": "2022-07-01",
    "nominal": 180.55,
    "real": 147.71,
    "basis": "transacao"
  },
  {
    "quarter": "2022-Q4",
    "date": "2022-10-01",
    "nominal": 182.49,
    "real": 146.32,
    "basis": "transacao"
  },
  {
    "quarter": "2023-Q1",
    "date": "2023-01-01",
    "nominal": 184.95,
    "real": 148.61,
    "basis": "transacao"
  },
  {
    "quarter": "2023-Q2",
    "date": "2023-04-01",
    "nominal": 190.72,
    "real": 151.08,
    "basis": "transacao"
  },
  {
    "quarter": "2023-Q3",
    "date": "2023-07-01",
    "nominal": 194.21,
    "real": 153.59,
    "basis": "transacao"
  },
  {
    "quarter": "2023-Q4",
    "date": "2023-10-01",
    "nominal": 196.79,
    "real": 155.17,
    "basis": "transacao"
  },
  {
    "quarter": "2024-Q1",
    "date": "2024-01-01",
    "nominal": 197.9,
    "real": 155.57,
    "basis": "transacao"
  },
  {
    "quarter": "2024-Q2",
    "date": "2024-04-01",
    "nominal": 205.62,
    "real": 158.61,
    "basis": "transacao"
  },
  {
    "quarter": "2024-Q3",
    "date": "2024-07-01",
    "nominal": 213.21,
    "real": 165.06,
    "basis": "transacao"
  },
  {
    "quarter": "2024-Q4",
    "date": "2024-10-01",
    "nominal": 219.55,
    "real": 168.72,
    "basis": "transacao"
  },
  {
    "quarter": "2025-Q1",
    "date": "2025-01-01",
    "nominal": 230.12,
    "real": 176.91,
    "basis": "transacao"
  },
  {
    "quarter": "2025-Q2",
    "date": "2025-04-01",
    "nominal": 241.06,
    "real": 181.87,
    "basis": "transacao"
  },
  {
    "quarter": "2025-Q3",
    "date": "2025-07-01",
    "nominal": 250.91,
    "real": 189.32,
    "basis": "transacao"
  },
  {
    "quarter": "2025-Q4",
    "date": "2025-10-01",
    "nominal": 261.01,
    "real": 196.18,
    "basis": "transacao"
  },
  {
    "quarter": "2026-Q1",
    "date": "2026-01-01",
    "nominal": 271.04,
    "real": 203.79,
    "basis": "transacao"
  }
]

/** INE, valor mediano de avaliação bancária (€/m²), mensal. Real: euros de agosto de 2026. */
export const bankValuations: readonly BankValuationDatum[] = [
  {
    "date": "2011-01-01",
    "place": "Portugal",
    "nominal": 877,
    "real": 1175
  },
  {
    "date": "2011-01-01",
    "place": "Lisboa",
    "nominal": 1705,
    "real": 2283
  },
  {
    "date": "2011-01-01",
    "place": "Porto",
    "nominal": 1067,
    "real": 1429
  },
  {
    "date": "2011-01-01",
    "place": "Coimbra",
    "nominal": 972,
    "real": 1302
  },
  {
    "date": "2011-02-01",
    "place": "Portugal",
    "nominal": 887,
    "real": 1188
  },
  {
    "date": "2011-02-01",
    "place": "Lisboa",
    "nominal": 1742,
    "real": 2333
  },
  {
    "date": "2011-02-01",
    "place": "Porto",
    "nominal": 1068,
    "real": 1430
  },
  {
    "date": "2011-02-01",
    "place": "Coimbra",
    "nominal": 992,
    "real": 1329
  },
  {
    "date": "2011-03-01",
    "place": "Portugal",
    "nominal": 898,
    "real": 1184
  },
  {
    "date": "2011-03-01",
    "place": "Lisboa",
    "nominal": 1781,
    "real": 2348
  },
  {
    "date": "2011-03-01",
    "place": "Porto",
    "nominal": 1128,
    "real": 1487
  },
  {
    "date": "2011-03-01",
    "place": "Coimbra",
    "nominal": 988,
    "real": 1302
  },
  {
    "date": "2011-04-01",
    "place": "Portugal",
    "nominal": 900,
    "real": 1181
  },
  {
    "date": "2011-04-01",
    "place": "Lisboa",
    "nominal": 1799,
    "real": 2361
  },
  {
    "date": "2011-04-01",
    "place": "Porto",
    "nominal": 1100,
    "real": 1444
  },
  {
    "date": "2011-04-01",
    "place": "Coimbra",
    "nominal": 989,
    "real": 1298
  },
  {
    "date": "2011-05-01",
    "place": "Portugal",
    "nominal": 889,
    "real": 1167
  },
  {
    "date": "2011-05-01",
    "place": "Lisboa",
    "nominal": 1764,
    "real": 2317
  },
  {
    "date": "2011-05-01",
    "place": "Porto",
    "nominal": 1096,
    "real": 1439
  },
  {
    "date": "2011-05-01",
    "place": "Coimbra",
    "nominal": 981,
    "real": 1288
  },
  {
    "date": "2011-06-01",
    "place": "Portugal",
    "nominal": 872,
    "real": 1148
  },
  {
    "date": "2011-06-01",
    "place": "Lisboa",
    "nominal": 1713,
    "real": 2255
  },
  {
    "date": "2011-06-01",
    "place": "Porto",
    "nominal": 986,
    "real": 1298
  },
  {
    "date": "2011-06-01",
    "place": "Coimbra",
    "nominal": 997,
    "real": 1312
  },
  {
    "date": "2011-07-01",
    "place": "Portugal",
    "nominal": 859,
    "real": 1132
  },
  {
    "date": "2011-07-01",
    "place": "Lisboa",
    "nominal": 1655,
    "real": 2180
  },
  {
    "date": "2011-07-01",
    "place": "Porto",
    "nominal": 1035,
    "real": 1363
  },
  {
    "date": "2011-07-01",
    "place": "Coimbra",
    "nominal": 1015,
    "real": 1337
  },
  {
    "date": "2011-08-01",
    "place": "Portugal",
    "nominal": 852,
    "real": 1127
  },
  {
    "date": "2011-08-01",
    "place": "Lisboa",
    "nominal": 1640,
    "real": 2170
  },
  {
    "date": "2011-08-01",
    "place": "Porto",
    "nominal": 1063,
    "real": 1406
  },
  {
    "date": "2011-08-01",
    "place": "Coimbra",
    "nominal": 1009,
    "real": 1335
  },
  {
    "date": "2011-09-01",
    "place": "Portugal",
    "nominal": 844,
    "real": 1108
  },
  {
    "date": "2011-09-01",
    "place": "Lisboa",
    "nominal": 1624,
    "real": 2131
  },
  {
    "date": "2011-09-01",
    "place": "Porto",
    "nominal": 1152,
    "real": 1512
  },
  {
    "date": "2011-09-01",
    "place": "Coimbra",
    "nominal": 985,
    "real": 1293
  },
  {
    "date": "2011-10-01",
    "place": "Portugal",
    "nominal": 833,
    "real": 1082
  },
  {
    "date": "2011-10-01",
    "place": "Lisboa",
    "nominal": 1633,
    "real": 2121
  },
  {
    "date": "2011-10-01",
    "place": "Porto",
    "nominal": 1063,
    "real": 1381
  },
  {
    "date": "2011-10-01",
    "place": "Coimbra",
    "nominal": 927,
    "real": 1204
  },
  {
    "date": "2011-11-01",
    "place": "Portugal",
    "nominal": 829,
    "real": 1077
  },
  {
    "date": "2011-11-01",
    "place": "Lisboa",
    "nominal": 1634,
    "real": 2124
  },
  {
    "date": "2011-11-01",
    "place": "Porto",
    "nominal": 1032,
    "real": 1341
  },
  {
    "date": "2011-11-01",
    "place": "Coimbra",
    "nominal": 941,
    "real": 1223
  },
  {
    "date": "2011-12-01",
    "place": "Portugal",
    "nominal": 818,
    "real": 1063
  },
  {
    "date": "2011-12-01",
    "place": "Lisboa",
    "nominal": 1640,
    "real": 2132
  },
  {
    "date": "2011-12-01",
    "place": "Porto",
    "nominal": 1027,
    "real": 1335
  },
  {
    "date": "2011-12-01",
    "place": "Coimbra",
    "nominal": 995,
    "real": 1293
  },
  {
    "date": "2012-01-01",
    "place": "Portugal",
    "nominal": 809,
    "real": 1047
  },
  {
    "date": "2012-01-01",
    "place": "Lisboa",
    "nominal": 1602,
    "real": 2073
  },
  {
    "date": "2012-01-01",
    "place": "Porto",
    "nominal": 1012,
    "real": 1309
  },
  {
    "date": "2012-01-01",
    "place": "Coimbra",
    "nominal": 1013,
    "real": 1311
  },
  {
    "date": "2012-02-01",
    "place": "Portugal",
    "nominal": 810,
    "real": 1047
  },
  {
    "date": "2012-02-01",
    "place": "Lisboa",
    "nominal": 1632,
    "real": 2110
  },
  {
    "date": "2012-02-01",
    "place": "Porto",
    "nominal": 1009,
    "real": 1304
  },
  {
    "date": "2012-02-01",
    "place": "Coimbra",
    "nominal": 956,
    "real": 1236
  },
  {
    "date": "2012-03-01",
    "place": "Portugal",
    "nominal": 811,
    "real": 1036
  },
  {
    "date": "2012-03-01",
    "place": "Lisboa",
    "nominal": 1597,
    "real": 2041
  },
  {
    "date": "2012-03-01",
    "place": "Porto",
    "nominal": 1009,
    "real": 1289
  },
  {
    "date": "2012-03-01",
    "place": "Coimbra",
    "nominal": 905,
    "real": 1156
  },
  {
    "date": "2012-04-01",
    "place": "Portugal",
    "nominal": 814,
    "real": 1037
  },
  {
    "date": "2012-04-01",
    "place": "Lisboa",
    "nominal": 1629,
    "real": 2076
  },
  {
    "date": "2012-04-01",
    "place": "Porto",
    "nominal": 1013,
    "real": 1291
  },
  {
    "date": "2012-04-01",
    "place": "Coimbra",
    "nominal": 912,
    "real": 1162
  },
  {
    "date": "2012-05-01",
    "place": "Portugal",
    "nominal": 800,
    "real": 1023
  },
  {
    "date": "2012-05-01",
    "place": "Lisboa",
    "nominal": 1590,
    "real": 2033
  },
  {
    "date": "2012-05-01",
    "place": "Porto",
    "nominal": 1013,
    "real": 1295
  },
  {
    "date": "2012-05-01",
    "place": "Coimbra",
    "nominal": 912,
    "real": 1166
  },
  {
    "date": "2012-06-01",
    "place": "Portugal",
    "nominal": 791,
    "real": 1014
  },
  {
    "date": "2012-06-01",
    "place": "Lisboa",
    "nominal": 1592,
    "real": 2040
  },
  {
    "date": "2012-06-01",
    "place": "Porto",
    "nominal": 1014,
    "real": 1299
  },
  {
    "date": "2012-06-01",
    "place": "Coimbra",
    "nominal": 968,
    "real": 1241
  },
  {
    "date": "2012-07-01",
    "place": "Portugal",
    "nominal": 787,
    "real": 1009
  },
  {
    "date": "2012-07-01",
    "place": "Lisboa",
    "nominal": 1535,
    "real": 1967
  },
  {
    "date": "2012-07-01",
    "place": "Porto",
    "nominal": 1038,
    "real": 1330
  },
  {
    "date": "2012-07-01",
    "place": "Coimbra",
    "nominal": 916,
    "real": 1174
  },
  {
    "date": "2012-08-01",
    "place": "Portugal",
    "nominal": 784,
    "real": 1006
  },
  {
    "date": "2012-08-01",
    "place": "Lisboa",
    "nominal": 1485,
    "real": 1906
  },
  {
    "date": "2012-08-01",
    "place": "Porto",
    "nominal": 1038,
    "real": 1332
  },
  {
    "date": "2012-08-01",
    "place": "Coimbra",
    "nominal": 881,
    "real": 1131
  },
  {
    "date": "2012-09-01",
    "place": "Portugal",
    "nominal": 784,
    "real": 1000
  },
  {
    "date": "2012-09-01",
    "place": "Lisboa",
    "nominal": 1495,
    "real": 1907
  },
  {
    "date": "2012-09-01",
    "place": "Porto",
    "nominal": 1038,
    "real": 1324
  },
  {
    "date": "2012-09-01",
    "place": "Coimbra",
    "nominal": 857,
    "real": 1093
  },
  {
    "date": "2012-10-01",
    "place": "Portugal",
    "nominal": 778,
    "real": 989
  },
  {
    "date": "2012-10-01",
    "place": "Lisboa",
    "nominal": 1560,
    "real": 1984
  },
  {
    "date": "2012-10-01",
    "place": "Porto",
    "nominal": 1029,
    "real": 1309
  },
  {
    "date": "2012-10-01",
    "place": "Coimbra",
    "nominal": 876,
    "real": 1114
  },
  {
    "date": "2012-11-01",
    "place": "Portugal",
    "nominal": 774,
    "real": 987
  },
  {
    "date": "2012-11-01",
    "place": "Lisboa",
    "nominal": 1552,
    "real": 1980
  },
  {
    "date": "2012-11-01",
    "place": "Porto",
    "nominal": 1005,
    "real": 1282
  },
  {
    "date": "2012-11-01",
    "place": "Coimbra",
    "nominal": 861,
    "real": 1098
  },
  {
    "date": "2012-12-01",
    "place": "Portugal",
    "nominal": 770,
    "real": 982
  },
  {
    "date": "2012-12-01",
    "place": "Lisboa",
    "nominal": 1546,
    "real": 1972
  },
  {
    "date": "2012-12-01",
    "place": "Porto",
    "nominal": 982,
    "real": 1253
  },
  {
    "date": "2012-12-01",
    "place": "Coimbra",
    "nominal": 907,
    "real": 1157
  },
  {
    "date": "2013-01-01",
    "place": "Portugal",
    "nominal": 759,
    "real": 980
  },
  {
    "date": "2013-01-01",
    "place": "Lisboa",
    "nominal": 1513,
    "real": 1954
  },
  {
    "date": "2013-01-01",
    "place": "Porto",
    "nominal": 955,
    "real": 1233
  },
  {
    "date": "2013-01-01",
    "place": "Coimbra",
    "nominal": 934,
    "real": 1206
  },
  {
    "date": "2013-02-01",
    "place": "Portugal",
    "nominal": 746,
    "real": 965
  },
  {
    "date": "2013-02-01",
    "place": "Lisboa",
    "nominal": 1515,
    "real": 1959
  },
  {
    "date": "2013-02-01",
    "place": "Porto",
    "nominal": 1001,
    "real": 1294
  },
  {
    "date": "2013-02-01",
    "place": "Coimbra",
    "nominal": 969,
    "real": 1253
  },
  {
    "date": "2013-03-01",
    "place": "Portugal",
    "nominal": 742,
    "real": 944
  },
  {
    "date": "2013-03-01",
    "place": "Lisboa",
    "nominal": 1497,
    "real": 1904
  },
  {
    "date": "2013-03-01",
    "place": "Porto",
    "nominal": 1097,
    "real": 1395
  },
  {
    "date": "2013-03-01",
    "place": "Coimbra",
    "nominal": 944,
    "real": 1201
  },
  {
    "date": "2013-04-01",
    "place": "Portugal",
    "nominal": 748,
    "real": 951
  },
  {
    "date": "2013-04-01",
    "place": "Lisboa",
    "nominal": 1497,
    "real": 1904
  },
  {
    "date": "2013-04-01",
    "place": "Porto",
    "nominal": 1097,
    "real": 1395
  },
  {
    "date": "2013-04-01",
    "place": "Coimbra",
    "nominal": 912,
    "real": 1160
  },
  {
    "date": "2013-05-01",
    "place": "Portugal",
    "nominal": 758,
    "real": 962
  },
  {
    "date": "2013-05-01",
    "place": "Lisboa",
    "nominal": 1469,
    "real": 1865
  },
  {
    "date": "2013-05-01",
    "place": "Porto",
    "nominal": 1034,
    "real": 1313
  },
  {
    "date": "2013-05-01",
    "place": "Coimbra",
    "nominal": 906,
    "real": 1150
  },
  {
    "date": "2013-06-01",
    "place": "Portugal",
    "nominal": 764,
    "real": 970
  },
  {
    "date": "2013-06-01",
    "place": "Lisboa",
    "nominal": 1443,
    "real": 1831
  },
  {
    "date": "2013-06-01",
    "place": "Porto",
    "nominal": 1026,
    "real": 1302
  },
  {
    "date": "2013-06-01",
    "place": "Coimbra",
    "nominal": 877,
    "real": 1113
  },
  {
    "date": "2013-07-01",
    "place": "Portugal",
    "nominal": 759,
    "real": 966
  },
  {
    "date": "2013-07-01",
    "place": "Lisboa",
    "nominal": 1465,
    "real": 1864
  },
  {
    "date": "2013-07-01",
    "place": "Porto",
    "nominal": 1025,
    "real": 1304
  },
  {
    "date": "2013-07-01",
    "place": "Coimbra",
    "nominal": 862,
    "real": 1097
  },
  {
    "date": "2013-08-01",
    "place": "Portugal",
    "nominal": 761,
    "real": 975
  },
  {
    "date": "2013-08-01",
    "place": "Lisboa",
    "nominal": 1480,
    "real": 1897
  },
  {
    "date": "2013-08-01",
    "place": "Porto",
    "nominal": 1000,
    "real": 1282
  },
  {
    "date": "2013-08-01",
    "place": "Coimbra",
    "nominal": 931,
    "real": 1193
  },
  {
    "date": "2013-09-01",
    "place": "Portugal",
    "nominal": 763,
    "real": 972
  },
  {
    "date": "2013-09-01",
    "place": "Lisboa",
    "nominal": 1520,
    "real": 1937
  },
  {
    "date": "2013-09-01",
    "place": "Porto",
    "nominal": 999,
    "real": 1273
  },
  {
    "date": "2013-09-01",
    "place": "Coimbra",
    "nominal": 949,
    "real": 1209
  },
  {
    "date": "2013-10-01",
    "place": "Portugal",
    "nominal": 765,
    "real": 975
  },
  {
    "date": "2013-10-01",
    "place": "Lisboa",
    "nominal": 1528,
    "real": 1948
  },
  {
    "date": "2013-10-01",
    "place": "Porto",
    "nominal": 999,
    "real": 1274
  },
  {
    "date": "2013-10-01",
    "place": "Coimbra",
    "nominal": 979,
    "real": 1248
  },
  {
    "date": "2013-11-01",
    "place": "Portugal",
    "nominal": 762,
    "real": 974
  },
  {
    "date": "2013-11-01",
    "place": "Lisboa",
    "nominal": 1516,
    "real": 1937
  },
  {
    "date": "2013-11-01",
    "place": "Porto",
    "nominal": 1025,
    "real": 1310
  },
  {
    "date": "2013-11-01",
    "place": "Coimbra",
    "nominal": 890,
    "real": 1137
  },
  {
    "date": "2013-12-01",
    "place": "Portugal",
    "nominal": 763,
    "real": 971
  },
  {
    "date": "2013-12-01",
    "place": "Lisboa",
    "nominal": 1503,
    "real": 1913
  },
  {
    "date": "2013-12-01",
    "place": "Porto",
    "nominal": 1039,
    "real": 1323
  },
  {
    "date": "2013-12-01",
    "place": "Coimbra",
    "nominal": 865,
    "real": 1101
  },
  {
    "date": "2014-01-01",
    "place": "Portugal",
    "nominal": 760,
    "real": 981
  },
  {
    "date": "2014-01-01",
    "place": "Lisboa",
    "nominal": 1477,
    "real": 1906
  },
  {
    "date": "2014-01-01",
    "place": "Porto",
    "nominal": 1070,
    "real": 1381
  },
  {
    "date": "2014-01-01",
    "place": "Coimbra",
    "nominal": 882,
    "real": 1138
  },
  {
    "date": "2014-02-01",
    "place": "Portugal",
    "nominal": 752,
    "real": 973
  },
  {
    "date": "2014-02-01",
    "place": "Lisboa",
    "nominal": 1458,
    "real": 1887
  },
  {
    "date": "2014-02-01",
    "place": "Porto",
    "nominal": 968,
    "real": 1253
  },
  {
    "date": "2014-02-01",
    "place": "Coimbra",
    "nominal": 962,
    "real": 1245
  },
  {
    "date": "2014-03-01",
    "place": "Portugal",
    "nominal": 739,
    "real": 944
  },
  {
    "date": "2014-03-01",
    "place": "Lisboa",
    "nominal": 1457,
    "real": 1860
  },
  {
    "date": "2014-03-01",
    "place": "Porto",
    "nominal": 954,
    "real": 1218
  },
  {
    "date": "2014-03-01",
    "place": "Coimbra",
    "nominal": 939,
    "real": 1199
  },
  {
    "date": "2014-04-01",
    "place": "Portugal",
    "nominal": 736,
    "real": 937
  },
  {
    "date": "2014-04-01",
    "place": "Lisboa",
    "nominal": 1459,
    "real": 1858
  },
  {
    "date": "2014-04-01",
    "place": "Porto",
    "nominal": 955,
    "real": 1216
  },
  {
    "date": "2014-04-01",
    "place": "Coimbra",
    "nominal": 827,
    "real": 1053
  },
  {
    "date": "2014-05-01",
    "place": "Portugal",
    "nominal": 738,
    "real": 941
  },
  {
    "date": "2014-05-01",
    "place": "Lisboa",
    "nominal": 1481,
    "real": 1889
  },
  {
    "date": "2014-05-01",
    "place": "Porto",
    "nominal": 1036,
    "real": 1321
  },
  {
    "date": "2014-05-01",
    "place": "Coimbra",
    "nominal": 767,
    "real": 978
  },
  {
    "date": "2014-06-01",
    "place": "Portugal",
    "nominal": 748,
    "real": 953
  },
  {
    "date": "2014-06-01",
    "place": "Lisboa",
    "nominal": 1463,
    "real": 1865
  },
  {
    "date": "2014-06-01",
    "place": "Porto",
    "nominal": 1069,
    "real": 1362
  },
  {
    "date": "2014-06-01",
    "place": "Coimbra",
    "nominal": 775,
    "real": 988
  },
  {
    "date": "2014-07-01",
    "place": "Portugal",
    "nominal": 763,
    "real": 979
  },
  {
    "date": "2014-07-01",
    "place": "Lisboa",
    "nominal": 1459,
    "real": 1872
  },
  {
    "date": "2014-07-01",
    "place": "Porto",
    "nominal": 1046,
    "real": 1342
  },
  {
    "date": "2014-07-01",
    "place": "Coimbra",
    "nominal": 813,
    "real": 1043
  },
  {
    "date": "2014-08-01",
    "place": "Portugal",
    "nominal": 775,
    "real": 997
  },
  {
    "date": "2014-08-01",
    "place": "Lisboa",
    "nominal": 1447,
    "real": 1861
  },
  {
    "date": "2014-08-01",
    "place": "Porto",
    "nominal": 965,
    "real": 1241
  },
  {
    "date": "2014-08-01",
    "place": "Coimbra",
    "nominal": 855,
    "real": 1100
  },
  {
    "date": "2014-09-01",
    "place": "Portugal",
    "nominal": 772,
    "real": 987
  },
  {
    "date": "2014-09-01",
    "place": "Lisboa",
    "nominal": 1450,
    "real": 1854
  },
  {
    "date": "2014-09-01",
    "place": "Porto",
    "nominal": 933,
    "real": 1193
  },
  {
    "date": "2014-09-01",
    "place": "Coimbra",
    "nominal": 894,
    "real": 1143
  },
  {
    "date": "2014-10-01",
    "place": "Portugal",
    "nominal": 756,
    "real": 964
  },
  {
    "date": "2014-10-01",
    "place": "Lisboa",
    "nominal": 1452,
    "real": 1851
  },
  {
    "date": "2014-10-01",
    "place": "Porto",
    "nominal": 960,
    "real": 1224
  },
  {
    "date": "2014-10-01",
    "place": "Coimbra",
    "nominal": 896,
    "real": 1142
  },
  {
    "date": "2014-11-01",
    "place": "Portugal",
    "nominal": 751,
    "real": 959
  },
  {
    "date": "2014-11-01",
    "place": "Lisboa",
    "nominal": 1463,
    "real": 1869
  },
  {
    "date": "2014-11-01",
    "place": "Porto",
    "nominal": 995,
    "real": 1271
  },
  {
    "date": "2014-11-01",
    "place": "Coimbra",
    "nominal": 922,
    "real": 1178
  },
  {
    "date": "2014-12-01",
    "place": "Portugal",
    "nominal": 751,
    "real": 959
  },
  {
    "date": "2014-12-01",
    "place": "Lisboa",
    "nominal": 1518,
    "real": 1939
  },
  {
    "date": "2014-12-01",
    "place": "Porto",
    "nominal": 1043,
    "real": 1333
  },
  {
    "date": "2014-12-01",
    "place": "Coimbra",
    "nominal": 894,
    "real": 1142
  },
  {
    "date": "2015-01-01",
    "place": "Portugal",
    "nominal": 756,
    "real": 980
  },
  {
    "date": "2015-01-01",
    "place": "Lisboa",
    "nominal": 1538,
    "real": 1993
  },
  {
    "date": "2015-01-01",
    "place": "Porto",
    "nominal": 1045,
    "real": 1354
  },
  {
    "date": "2015-01-01",
    "place": "Coimbra",
    "nominal": 896,
    "real": 1161
  },
  {
    "date": "2015-02-01",
    "place": "Portugal",
    "nominal": 756,
    "real": 980
  },
  {
    "date": "2015-02-01",
    "place": "Lisboa",
    "nominal": 1547,
    "real": 2006
  },
  {
    "date": "2015-02-01",
    "place": "Porto",
    "nominal": 1036,
    "real": 1344
  },
  {
    "date": "2015-02-01",
    "place": "Coimbra",
    "nominal": 857,
    "real": 1111
  },
  {
    "date": "2015-03-01",
    "place": "Portugal",
    "nominal": 756,
    "real": 962
  },
  {
    "date": "2015-03-01",
    "place": "Lisboa",
    "nominal": 1522,
    "real": 1937
  },
  {
    "date": "2015-03-01",
    "place": "Porto",
    "nominal": 991,
    "real": 1261
  },
  {
    "date": "2015-03-01",
    "place": "Coimbra",
    "nominal": 884,
    "real": 1125
  },
  {
    "date": "2015-04-01",
    "place": "Portugal",
    "nominal": 760,
    "real": 964
  },
  {
    "date": "2015-04-01",
    "place": "Lisboa",
    "nominal": 1527,
    "real": 1937
  },
  {
    "date": "2015-04-01",
    "place": "Porto",
    "nominal": 974,
    "real": 1236
  },
  {
    "date": "2015-04-01",
    "place": "Coimbra",
    "nominal": 913,
    "real": 1158
  },
  {
    "date": "2015-05-01",
    "place": "Portugal",
    "nominal": 768,
    "real": 970
  },
  {
    "date": "2015-05-01",
    "place": "Lisboa",
    "nominal": 1520,
    "real": 1920
  },
  {
    "date": "2015-05-01",
    "place": "Porto",
    "nominal": 982,
    "real": 1241
  },
  {
    "date": "2015-05-01",
    "place": "Coimbra",
    "nominal": 952,
    "real": 1203
  },
  {
    "date": "2015-06-01",
    "place": "Portugal",
    "nominal": 769,
    "real": 972
  },
  {
    "date": "2015-06-01",
    "place": "Lisboa",
    "nominal": 1529,
    "real": 1933
  },
  {
    "date": "2015-06-01",
    "place": "Porto",
    "nominal": 1039,
    "real": 1314
  },
  {
    "date": "2015-06-01",
    "place": "Coimbra",
    "nominal": 954,
    "real": 1206
  },
  {
    "date": "2015-07-01",
    "place": "Portugal",
    "nominal": 776,
    "real": 988
  },
  {
    "date": "2015-07-01",
    "place": "Lisboa",
    "nominal": 1529,
    "real": 1947
  },
  {
    "date": "2015-07-01",
    "place": "Porto",
    "nominal": 1045,
    "real": 1331
  },
  {
    "date": "2015-07-01",
    "place": "Coimbra",
    "nominal": 952,
    "real": 1212
  },
  {
    "date": "2015-08-01",
    "place": "Portugal",
    "nominal": 774,
    "real": 989
  },
  {
    "date": "2015-08-01",
    "place": "Lisboa",
    "nominal": 1546,
    "real": 1976
  },
  {
    "date": "2015-08-01",
    "place": "Porto",
    "nominal": 1063,
    "real": 1358
  },
  {
    "date": "2015-08-01",
    "place": "Coimbra",
    "nominal": 926,
    "real": 1183
  },
  {
    "date": "2015-09-01",
    "place": "Portugal",
    "nominal": 777,
    "real": 985
  },
  {
    "date": "2015-09-01",
    "place": "Lisboa",
    "nominal": 1567,
    "real": 1987
  },
  {
    "date": "2015-09-01",
    "place": "Porto",
    "nominal": 1042,
    "real": 1321
  },
  {
    "date": "2015-09-01",
    "place": "Coimbra",
    "nominal": 952,
    "real": 1207
  },
  {
    "date": "2015-10-01",
    "place": "Portugal",
    "nominal": 780,
    "real": 988
  },
  {
    "date": "2015-10-01",
    "place": "Lisboa",
    "nominal": 1584,
    "real": 2006
  },
  {
    "date": "2015-10-01",
    "place": "Porto",
    "nominal": 1069,
    "real": 1354
  },
  {
    "date": "2015-10-01",
    "place": "Coimbra",
    "nominal": 946,
    "real": 1198
  },
  {
    "date": "2015-11-01",
    "place": "Portugal",
    "nominal": 783,
    "real": 994
  },
  {
    "date": "2015-11-01",
    "place": "Lisboa",
    "nominal": 1601,
    "real": 2032
  },
  {
    "date": "2015-11-01",
    "place": "Porto",
    "nominal": 1105,
    "real": 1402
  },
  {
    "date": "2015-11-01",
    "place": "Coimbra",
    "nominal": 970,
    "real": 1231
  },
  {
    "date": "2015-12-01",
    "place": "Portugal",
    "nominal": 788,
    "real": 1003
  },
  {
    "date": "2015-12-01",
    "place": "Lisboa",
    "nominal": 1614,
    "real": 2054
  },
  {
    "date": "2015-12-01",
    "place": "Porto",
    "nominal": 1107,
    "real": 1409
  },
  {
    "date": "2015-12-01",
    "place": "Coimbra",
    "nominal": 932,
    "real": 1186
  },
  {
    "date": "2016-01-01",
    "place": "Portugal",
    "nominal": 785,
    "real": 1009
  },
  {
    "date": "2016-01-01",
    "place": "Lisboa",
    "nominal": 1643,
    "real": 2113
  },
  {
    "date": "2016-01-01",
    "place": "Porto",
    "nominal": 1121,
    "real": 1441
  },
  {
    "date": "2016-01-01",
    "place": "Coimbra",
    "nominal": 928,
    "real": 1193
  },
  {
    "date": "2016-02-01",
    "place": "Portugal",
    "nominal": 785,
    "real": 1014
  },
  {
    "date": "2016-02-01",
    "place": "Lisboa",
    "nominal": 1658,
    "real": 2142
  },
  {
    "date": "2016-02-01",
    "place": "Porto",
    "nominal": 1113,
    "real": 1438
  },
  {
    "date": "2016-02-01",
    "place": "Coimbra",
    "nominal": 882,
    "real": 1139
  },
  {
    "date": "2016-03-01",
    "place": "Portugal",
    "nominal": 788,
    "real": 998
  },
  {
    "date": "2016-03-01",
    "place": "Lisboa",
    "nominal": 1699,
    "real": 2153
  },
  {
    "date": "2016-03-01",
    "place": "Porto",
    "nominal": 1146,
    "real": 1452
  },
  {
    "date": "2016-03-01",
    "place": "Coimbra",
    "nominal": 903,
    "real": 1144
  },
  {
    "date": "2016-04-01",
    "place": "Portugal",
    "nominal": 794,
    "real": 1003
  },
  {
    "date": "2016-04-01",
    "place": "Lisboa",
    "nominal": 1689,
    "real": 2133
  },
  {
    "date": "2016-04-01",
    "place": "Porto",
    "nominal": 1112,
    "real": 1404
  },
  {
    "date": "2016-04-01",
    "place": "Coimbra",
    "nominal": 889,
    "real": 1123
  },
  {
    "date": "2016-05-01",
    "place": "Portugal",
    "nominal": 800,
    "real": 1007
  },
  {
    "date": "2016-05-01",
    "place": "Lisboa",
    "nominal": 1724,
    "real": 2171
  },
  {
    "date": "2016-05-01",
    "place": "Porto",
    "nominal": 1146,
    "real": 1443
  },
  {
    "date": "2016-05-01",
    "place": "Coimbra",
    "nominal": 906,
    "real": 1141
  },
  {
    "date": "2016-06-01",
    "place": "Portugal",
    "nominal": 803,
    "real": 1010
  },
  {
    "date": "2016-06-01",
    "place": "Lisboa",
    "nominal": 1745,
    "real": 2194
  },
  {
    "date": "2016-06-01",
    "place": "Porto",
    "nominal": 1128,
    "real": 1418
  },
  {
    "date": "2016-06-01",
    "place": "Coimbra",
    "nominal": 894,
    "real": 1124
  },
  {
    "date": "2016-07-01",
    "place": "Portugal",
    "nominal": 806,
    "real": 1020
  },
  {
    "date": "2016-07-01",
    "place": "Lisboa",
    "nominal": 1786,
    "real": 2261
  },
  {
    "date": "2016-07-01",
    "place": "Porto",
    "nominal": 1129,
    "real": 1429
  },
  {
    "date": "2016-07-01",
    "place": "Coimbra",
    "nominal": 904,
    "real": 1144
  },
  {
    "date": "2016-08-01",
    "place": "Portugal",
    "nominal": 814,
    "real": 1033
  },
  {
    "date": "2016-08-01",
    "place": "Lisboa",
    "nominal": 1830,
    "real": 2322
  },
  {
    "date": "2016-08-01",
    "place": "Porto",
    "nominal": 1130,
    "real": 1434
  },
  {
    "date": "2016-08-01",
    "place": "Coimbra",
    "nominal": 917,
    "real": 1163
  },
  {
    "date": "2016-09-01",
    "place": "Portugal",
    "nominal": 816,
    "real": 1028
  },
  {
    "date": "2016-09-01",
    "place": "Lisboa",
    "nominal": 1856,
    "real": 2338
  },
  {
    "date": "2016-09-01",
    "place": "Porto",
    "nominal": 1125,
    "real": 1417
  },
  {
    "date": "2016-09-01",
    "place": "Coimbra",
    "nominal": 930,
    "real": 1172
  },
  {
    "date": "2016-10-01",
    "place": "Portugal",
    "nominal": 820,
    "real": 1030
  },
  {
    "date": "2016-10-01",
    "place": "Lisboa",
    "nominal": 1859,
    "real": 2334
  },
  {
    "date": "2016-10-01",
    "place": "Porto",
    "nominal": 1184,
    "real": 1487
  },
  {
    "date": "2016-10-01",
    "place": "Coimbra",
    "nominal": 921,
    "real": 1156
  },
  {
    "date": "2016-11-01",
    "place": "Portugal",
    "nominal": 826,
    "real": 1042
  },
  {
    "date": "2016-11-01",
    "place": "Lisboa",
    "nominal": 1875,
    "real": 2366
  },
  {
    "date": "2016-11-01",
    "place": "Porto",
    "nominal": 1245,
    "real": 1571
  },
  {
    "date": "2016-11-01",
    "place": "Coimbra",
    "nominal": 905,
    "real": 1142
  },
  {
    "date": "2016-12-01",
    "place": "Portugal",
    "nominal": 833,
    "real": 1051
  },
  {
    "date": "2016-12-01",
    "place": "Lisboa",
    "nominal": 1905,
    "real": 2403
  },
  {
    "date": "2016-12-01",
    "place": "Porto",
    "nominal": 1281,
    "real": 1616
  },
  {
    "date": "2016-12-01",
    "place": "Coimbra",
    "nominal": 914,
    "real": 1153
  },
  {
    "date": "2017-01-01",
    "place": "Portugal",
    "nominal": 841,
    "real": 1067
  },
  {
    "date": "2017-01-01",
    "place": "Lisboa",
    "nominal": 1952,
    "real": 2477
  },
  {
    "date": "2017-01-01",
    "place": "Porto",
    "nominal": 1258,
    "real": 1596
  },
  {
    "date": "2017-01-01",
    "place": "Coimbra",
    "nominal": 929,
    "real": 1179
  },
  {
    "date": "2017-02-01",
    "place": "Portugal",
    "nominal": 847,
    "real": 1077
  },
  {
    "date": "2017-02-01",
    "place": "Lisboa",
    "nominal": 1984,
    "real": 2523
  },
  {
    "date": "2017-02-01",
    "place": "Porto",
    "nominal": 1258,
    "real": 1600
  },
  {
    "date": "2017-02-01",
    "place": "Coimbra",
    "nominal": 924,
    "real": 1175
  },
  {
    "date": "2017-03-01",
    "place": "Portugal",
    "nominal": 849,
    "real": 1061
  },
  {
    "date": "2017-03-01",
    "place": "Lisboa",
    "nominal": 2037,
    "real": 2546
  },
  {
    "date": "2017-03-01",
    "place": "Porto",
    "nominal": 1253,
    "real": 1566
  },
  {
    "date": "2017-03-01",
    "place": "Coimbra",
    "nominal": 904,
    "real": 1130
  },
  {
    "date": "2017-04-01",
    "place": "Portugal",
    "nominal": 854,
    "real": 1057
  },
  {
    "date": "2017-04-01",
    "place": "Lisboa",
    "nominal": 2064,
    "real": 2556
  },
  {
    "date": "2017-04-01",
    "place": "Porto",
    "nominal": 1263,
    "real": 1564
  },
  {
    "date": "2017-04-01",
    "place": "Coimbra",
    "nominal": 939,
    "real": 1163
  },
  {
    "date": "2017-05-01",
    "place": "Portugal",
    "nominal": 857,
    "real": 1064
  },
  {
    "date": "2017-05-01",
    "place": "Lisboa",
    "nominal": 2108,
    "real": 2616
  },
  {
    "date": "2017-05-01",
    "place": "Porto",
    "nominal": 1258,
    "real": 1561
  },
  {
    "date": "2017-05-01",
    "place": "Coimbra",
    "nominal": 972,
    "real": 1206
  },
  {
    "date": "2017-06-01",
    "place": "Portugal",
    "nominal": 860,
    "real": 1072
  },
  {
    "date": "2017-06-01",
    "place": "Lisboa",
    "nominal": 2126,
    "real": 2649
  },
  {
    "date": "2017-06-01",
    "place": "Porto",
    "nominal": 1296,
    "real": 1615
  },
  {
    "date": "2017-06-01",
    "place": "Coimbra",
    "nominal": 1007,
    "real": 1255
  },
  {
    "date": "2017-07-01",
    "place": "Portugal",
    "nominal": 861,
    "real": 1080
  },
  {
    "date": "2017-07-01",
    "place": "Lisboa",
    "nominal": 2173,
    "real": 2726
  },
  {
    "date": "2017-07-01",
    "place": "Porto",
    "nominal": 1305,
    "real": 1637
  },
  {
    "date": "2017-07-01",
    "place": "Coimbra",
    "nominal": 1032,
    "real": 1295
  },
  {
    "date": "2017-08-01",
    "place": "Portugal",
    "nominal": 868,
    "real": 1089
  },
  {
    "date": "2017-08-01",
    "place": "Lisboa",
    "nominal": 2218,
    "real": 2782
  },
  {
    "date": "2017-08-01",
    "place": "Porto",
    "nominal": 1314,
    "real": 1648
  },
  {
    "date": "2017-08-01",
    "place": "Coimbra",
    "nominal": 1019,
    "real": 1278
  },
  {
    "date": "2017-09-01",
    "place": "Portugal",
    "nominal": 881,
    "real": 1095
  },
  {
    "date": "2017-09-01",
    "place": "Lisboa",
    "nominal": 2271,
    "real": 2822
  },
  {
    "date": "2017-09-01",
    "place": "Porto",
    "nominal": 1283,
    "real": 1594
  },
  {
    "date": "2017-09-01",
    "place": "Coimbra",
    "nominal": 1021,
    "real": 1269
  },
  {
    "date": "2017-10-01",
    "place": "Portugal",
    "nominal": 886,
    "real": 1097
  },
  {
    "date": "2017-10-01",
    "place": "Lisboa",
    "nominal": 2313,
    "real": 2864
  },
  {
    "date": "2017-10-01",
    "place": "Porto",
    "nominal": 1334,
    "real": 1652
  },
  {
    "date": "2017-10-01",
    "place": "Coimbra",
    "nominal": 1011,
    "real": 1252
  },
  {
    "date": "2017-11-01",
    "place": "Portugal",
    "nominal": 889,
    "real": 1105
  },
  {
    "date": "2017-11-01",
    "place": "Lisboa",
    "nominal": 2380,
    "real": 2958
  },
  {
    "date": "2017-11-01",
    "place": "Porto",
    "nominal": 1385,
    "real": 1721
  },
  {
    "date": "2017-11-01",
    "place": "Coimbra",
    "nominal": 1043,
    "real": 1296
  },
  {
    "date": "2017-12-01",
    "place": "Portugal",
    "nominal": 891,
    "real": 1108
  },
  {
    "date": "2017-12-01",
    "place": "Lisboa",
    "nominal": 2444,
    "real": 3038
  },
  {
    "date": "2017-12-01",
    "place": "Porto",
    "nominal": 1430,
    "real": 1778
  },
  {
    "date": "2017-12-01",
    "place": "Coimbra",
    "nominal": 1053,
    "real": 1309
  },
  {
    "date": "2018-01-01",
    "place": "Portugal",
    "nominal": 902,
    "real": 1133
  },
  {
    "date": "2018-01-01",
    "place": "Lisboa",
    "nominal": 2483,
    "real": 3119
  },
  {
    "date": "2018-01-01",
    "place": "Porto",
    "nominal": 1448,
    "real": 1819
  },
  {
    "date": "2018-01-01",
    "place": "Coimbra",
    "nominal": 1073,
    "real": 1348
  },
  {
    "date": "2018-02-01",
    "place": "Portugal",
    "nominal": 911,
    "real": 1152
  },
  {
    "date": "2018-02-01",
    "place": "Lisboa",
    "nominal": 2531,
    "real": 3201
  },
  {
    "date": "2018-02-01",
    "place": "Porto",
    "nominal": 1469,
    "real": 1858
  },
  {
    "date": "2018-02-01",
    "place": "Coimbra",
    "nominal": 1061,
    "real": 1342
  },
  {
    "date": "2018-03-01",
    "place": "Portugal",
    "nominal": 920,
    "real": 1142
  },
  {
    "date": "2018-03-01",
    "place": "Lisboa",
    "nominal": 2610,
    "real": 3240
  },
  {
    "date": "2018-03-01",
    "place": "Porto",
    "nominal": 1504,
    "real": 1867
  },
  {
    "date": "2018-03-01",
    "place": "Coimbra",
    "nominal": 1055,
    "real": 1310
  },
  {
    "date": "2018-04-01",
    "place": "Portugal",
    "nominal": 924,
    "real": 1140
  },
  {
    "date": "2018-04-01",
    "place": "Lisboa",
    "nominal": 2668,
    "real": 3290
  },
  {
    "date": "2018-04-01",
    "place": "Porto",
    "nominal": 1495,
    "real": 1844
  },
  {
    "date": "2018-04-01",
    "place": "Coimbra",
    "nominal": 1040,
    "real": 1283
  },
  {
    "date": "2018-05-01",
    "place": "Portugal",
    "nominal": 929,
    "real": 1141
  },
  {
    "date": "2018-05-01",
    "place": "Lisboa",
    "nominal": 2727,
    "real": 3350
  },
  {
    "date": "2018-05-01",
    "place": "Porto",
    "nominal": 1505,
    "real": 1849
  },
  {
    "date": "2018-05-01",
    "place": "Coimbra",
    "nominal": 1010,
    "real": 1241
  },
  {
    "date": "2018-06-01",
    "place": "Portugal",
    "nominal": 932,
    "real": 1144
  },
  {
    "date": "2018-06-01",
    "place": "Lisboa",
    "nominal": 2727,
    "real": 3347
  },
  {
    "date": "2018-06-01",
    "place": "Porto",
    "nominal": 1508,
    "real": 1851
  },
  {
    "date": "2018-06-01",
    "place": "Coimbra",
    "nominal": 1023,
    "real": 1256
  },
  {
    "date": "2018-07-01",
    "place": "Portugal",
    "nominal": 941,
    "real": 1162
  },
  {
    "date": "2018-07-01",
    "place": "Lisboa",
    "nominal": 2750,
    "real": 3396
  },
  {
    "date": "2018-07-01",
    "place": "Porto",
    "nominal": 1553,
    "real": 1918
  },
  {
    "date": "2018-07-01",
    "place": "Coimbra",
    "nominal": 1036,
    "real": 1279
  },
  {
    "date": "2018-08-01",
    "place": "Portugal",
    "nominal": 951,
    "real": 1179
  },
  {
    "date": "2018-08-01",
    "place": "Lisboa",
    "nominal": 2755,
    "real": 3414
  },
  {
    "date": "2018-08-01",
    "place": "Porto",
    "nominal": 1588,
    "real": 1968
  },
  {
    "date": "2018-08-01",
    "place": "Coimbra",
    "nominal": 1044,
    "real": 1294
  },
  {
    "date": "2018-09-01",
    "place": "Portugal",
    "nominal": 959,
    "real": 1175
  },
  {
    "date": "2018-09-01",
    "place": "Lisboa",
    "nominal": 2798,
    "real": 3429
  },
  {
    "date": "2018-09-01",
    "place": "Porto",
    "nominal": 1635,
    "real": 2004
  },
  {
    "date": "2018-09-01",
    "place": "Coimbra",
    "nominal": 1052,
    "real": 1289
  },
  {
    "date": "2018-10-01",
    "place": "Portugal",
    "nominal": 967,
    "real": 1186
  },
  {
    "date": "2018-10-01",
    "place": "Lisboa",
    "nominal": 2800,
    "real": 3434
  },
  {
    "date": "2018-10-01",
    "place": "Porto",
    "nominal": 1667,
    "real": 2045
  },
  {
    "date": "2018-10-01",
    "place": "Coimbra",
    "nominal": 1051,
    "real": 1289
  },
  {
    "date": "2018-11-01",
    "place": "Portugal",
    "nominal": 968,
    "real": 1193
  },
  {
    "date": "2018-11-01",
    "place": "Lisboa",
    "nominal": 2802,
    "real": 3452
  },
  {
    "date": "2018-11-01",
    "place": "Porto",
    "nominal": 1713,
    "real": 2111
  },
  {
    "date": "2018-11-01",
    "place": "Coimbra",
    "nominal": 1049,
    "real": 1292
  },
  {
    "date": "2018-12-01",
    "place": "Portugal",
    "nominal": 977,
    "real": 1207
  },
  {
    "date": "2018-12-01",
    "place": "Lisboa",
    "nominal": 2846,
    "real": 3515
  },
  {
    "date": "2018-12-01",
    "place": "Porto",
    "nominal": 1782,
    "real": 2201
  },
  {
    "date": "2018-12-01",
    "place": "Coimbra",
    "nominal": 1030,
    "real": 1272
  },
  {
    "date": "2019-01-01",
    "place": "Portugal",
    "nominal": 983,
    "real": 1229
  },
  {
    "date": "2019-01-01",
    "place": "Lisboa",
    "nominal": 2851,
    "real": 3564
  },
  {
    "date": "2019-01-01",
    "place": "Porto",
    "nominal": 1803,
    "real": 2254
  },
  {
    "date": "2019-01-01",
    "place": "Coimbra",
    "nominal": 1037,
    "real": 1296
  },
  {
    "date": "2019-02-01",
    "place": "Portugal",
    "nominal": 1000,
    "real": 1253
  },
  {
    "date": "2019-02-01",
    "place": "Lisboa",
    "nominal": 2906,
    "real": 3641
  },
  {
    "date": "2019-02-01",
    "place": "Porto",
    "nominal": 1812,
    "real": 2270
  },
  {
    "date": "2019-02-01",
    "place": "Coimbra",
    "nominal": 1062,
    "real": 1330
  },
  {
    "date": "2019-03-01",
    "place": "Portugal",
    "nominal": 1006,
    "real": 1238
  },
  {
    "date": "2019-03-01",
    "place": "Lisboa",
    "nominal": 2880,
    "real": 3545
  },
  {
    "date": "2019-03-01",
    "place": "Porto",
    "nominal": 1796,
    "real": 2211
  },
  {
    "date": "2019-03-01",
    "place": "Coimbra",
    "nominal": 1082,
    "real": 1332
  },
  {
    "date": "2019-04-01",
    "place": "Portugal",
    "nominal": 1015,
    "real": 1242
  },
  {
    "date": "2019-04-01",
    "place": "Lisboa",
    "nominal": 2906,
    "real": 3557
  },
  {
    "date": "2019-04-01",
    "place": "Porto",
    "nominal": 1815,
    "real": 2221
  },
  {
    "date": "2019-04-01",
    "place": "Coimbra",
    "nominal": 1097,
    "real": 1343
  },
  {
    "date": "2019-05-01",
    "place": "Portugal",
    "nominal": 1023,
    "real": 1251
  },
  {
    "date": "2019-05-01",
    "place": "Lisboa",
    "nominal": 2880,
    "real": 3523
  },
  {
    "date": "2019-05-01",
    "place": "Porto",
    "nominal": 1835,
    "real": 2244
  },
  {
    "date": "2019-05-01",
    "place": "Coimbra",
    "nominal": 1131,
    "real": 1383
  },
  {
    "date": "2019-06-01",
    "place": "Portugal",
    "nominal": 1030,
    "real": 1259
  },
  {
    "date": "2019-06-01",
    "place": "Lisboa",
    "nominal": 2938,
    "real": 3592
  },
  {
    "date": "2019-06-01",
    "place": "Porto",
    "nominal": 1851,
    "real": 2263
  },
  {
    "date": "2019-06-01",
    "place": "Coimbra",
    "nominal": 1146,
    "real": 1401
  },
  {
    "date": "2019-07-01",
    "place": "Portugal",
    "nominal": 1044,
    "real": 1293
  },
  {
    "date": "2019-07-01",
    "place": "Lisboa",
    "nominal": 2944,
    "real": 3647
  },
  {
    "date": "2019-07-01",
    "place": "Porto",
    "nominal": 1854,
    "real": 2297
  },
  {
    "date": "2019-07-01",
    "place": "Coimbra",
    "nominal": 1190,
    "real": 1474
  },
  {
    "date": "2019-08-01",
    "place": "Portugal",
    "nominal": 1054,
    "real": 1307
  },
  {
    "date": "2019-08-01",
    "place": "Lisboa",
    "nominal": 3000,
    "real": 3721
  },
  {
    "date": "2019-08-01",
    "place": "Porto",
    "nominal": 1912,
    "real": 2372
  },
  {
    "date": "2019-08-01",
    "place": "Coimbra",
    "nominal": 1188,
    "real": 1474
  },
  {
    "date": "2019-09-01",
    "place": "Portugal",
    "nominal": 1066,
    "real": 1308
  },
  {
    "date": "2019-09-01",
    "place": "Lisboa",
    "nominal": 3021,
    "real": 3706
  },
  {
    "date": "2019-09-01",
    "place": "Porto",
    "nominal": 1927,
    "real": 2364
  },
  {
    "date": "2019-09-01",
    "place": "Coimbra",
    "nominal": 1200,
    "real": 1472
  },
  {
    "date": "2019-10-01",
    "place": "Portugal",
    "nominal": 1069,
    "real": 1311
  },
  {
    "date": "2019-10-01",
    "place": "Lisboa",
    "nominal": 3000,
    "real": 3679
  },
  {
    "date": "2019-10-01",
    "place": "Porto",
    "nominal": 1906,
    "real": 2338
  },
  {
    "date": "2019-10-01",
    "place": "Coimbra",
    "nominal": 1198,
    "real": 1469
  },
  {
    "date": "2019-11-01",
    "place": "Portugal",
    "nominal": 1076,
    "real": 1322
  },
  {
    "date": "2019-11-01",
    "place": "Lisboa",
    "nominal": 2989,
    "real": 3671
  },
  {
    "date": "2019-11-01",
    "place": "Porto",
    "nominal": 1936,
    "real": 2378
  },
  {
    "date": "2019-11-01",
    "place": "Coimbra",
    "nominal": 1193,
    "real": 1465
  },
  {
    "date": "2019-12-01",
    "place": "Portugal",
    "nominal": 1091,
    "real": 1342
  },
  {
    "date": "2019-12-01",
    "place": "Lisboa",
    "nominal": 3016,
    "real": 3709
  },
  {
    "date": "2019-12-01",
    "place": "Porto",
    "nominal": 1910,
    "real": 2349
  },
  {
    "date": "2019-12-01",
    "place": "Coimbra",
    "nominal": 1169,
    "real": 1438
  },
  {
    "date": "2020-01-01",
    "place": "Portugal",
    "nominal": 1103,
    "real": 1368
  },
  {
    "date": "2020-01-01",
    "place": "Lisboa",
    "nominal": 3061,
    "real": 3796
  },
  {
    "date": "2020-01-01",
    "place": "Porto",
    "nominal": 1906,
    "real": 2364
  },
  {
    "date": "2020-01-01",
    "place": "Coimbra",
    "nominal": 1169,
    "real": 1450
  },
  {
    "date": "2020-02-01",
    "place": "Portugal",
    "nominal": 1111,
    "real": 1387
  },
  {
    "date": "2020-02-01",
    "place": "Lisboa",
    "nominal": 3121,
    "real": 3895
  },
  {
    "date": "2020-02-01",
    "place": "Porto",
    "nominal": 1855,
    "real": 2315
  },
  {
    "date": "2020-02-01",
    "place": "Coimbra",
    "nominal": 1208,
    "real": 1508
  },
  {
    "date": "2020-03-01",
    "place": "Portugal",
    "nominal": 1110,
    "real": 1366
  },
  {
    "date": "2020-03-01",
    "place": "Lisboa",
    "nominal": 3133,
    "real": 3855
  },
  {
    "date": "2020-03-01",
    "place": "Porto",
    "nominal": 1889,
    "real": 2324
  },
  {
    "date": "2020-03-01",
    "place": "Coimbra",
    "nominal": 1222,
    "real": 1504
  },
  {
    "date": "2020-04-01",
    "place": "Portugal",
    "nominal": 1111,
    "real": 1363
  },
  {
    "date": "2020-04-01",
    "place": "Lisboa",
    "nominal": 3176,
    "real": 3895
  },
  {
    "date": "2020-04-01",
    "place": "Porto",
    "nominal": 1958,
    "real": 2402
  },
  {
    "date": "2020-04-01",
    "place": "Coimbra",
    "nominal": 1209,
    "real": 1483
  },
  {
    "date": "2020-05-01",
    "place": "Portugal",
    "nominal": 1114,
    "real": 1373
  },
  {
    "date": "2020-05-01",
    "place": "Lisboa",
    "nominal": 3084,
    "real": 3800
  },
  {
    "date": "2020-05-01",
    "place": "Porto",
    "nominal": 1965,
    "real": 2421
  },
  {
    "date": "2020-05-01",
    "place": "Coimbra",
    "nominal": 1191,
    "real": 1467
  },
  {
    "date": "2020-06-01",
    "place": "Portugal",
    "nominal": 1119,
    "real": 1367
  },
  {
    "date": "2020-06-01",
    "place": "Lisboa",
    "nominal": 3010,
    "real": 3676
  },
  {
    "date": "2020-06-01",
    "place": "Porto",
    "nominal": 1943,
    "real": 2373
  },
  {
    "date": "2020-06-01",
    "place": "Coimbra",
    "nominal": 1196,
    "real": 1461
  },
  {
    "date": "2020-07-01",
    "place": "Portugal",
    "nominal": 1127,
    "real": 1394
  },
  {
    "date": "2020-07-01",
    "place": "Lisboa",
    "nominal": 3005,
    "real": 3718
  },
  {
    "date": "2020-07-01",
    "place": "Porto",
    "nominal": 1928,
    "real": 2385
  },
  {
    "date": "2020-07-01",
    "place": "Coimbra",
    "nominal": 1183,
    "real": 1464
  },
  {
    "date": "2020-08-01",
    "place": "Portugal",
    "nominal": 1128,
    "real": 1399
  },
  {
    "date": "2020-08-01",
    "place": "Lisboa",
    "nominal": 3070,
    "real": 3808
  },
  {
    "date": "2020-08-01",
    "place": "Porto",
    "nominal": 1927,
    "real": 2390
  },
  {
    "date": "2020-08-01",
    "place": "Coimbra",
    "nominal": 1167,
    "real": 1448
  },
  {
    "date": "2020-09-01",
    "place": "Portugal",
    "nominal": 1128,
    "real": 1386
  },
  {
    "date": "2020-09-01",
    "place": "Lisboa",
    "nominal": 3080,
    "real": 3784
  },
  {
    "date": "2020-09-01",
    "place": "Porto",
    "nominal": 1972,
    "real": 2423
  },
  {
    "date": "2020-09-01",
    "place": "Coimbra",
    "nominal": 1172,
    "real": 1440
  },
  {
    "date": "2020-10-01",
    "place": "Portugal",
    "nominal": 1131,
    "real": 1388
  },
  {
    "date": "2020-10-01",
    "place": "Lisboa",
    "nominal": 3037,
    "real": 3727
  },
  {
    "date": "2020-10-01",
    "place": "Porto",
    "nominal": 1951,
    "real": 2394
  },
  {
    "date": "2020-10-01",
    "place": "Coimbra",
    "nominal": 1188,
    "real": 1458
  },
  {
    "date": "2020-11-01",
    "place": "Portugal",
    "nominal": 1144,
    "real": 1408
  },
  {
    "date": "2020-11-01",
    "place": "Lisboa",
    "nominal": 3015,
    "real": 3711
  },
  {
    "date": "2020-11-01",
    "place": "Porto",
    "nominal": 1982,
    "real": 2440
  },
  {
    "date": "2020-11-01",
    "place": "Coimbra",
    "nominal": 1203,
    "real": 1481
  },
  {
    "date": "2020-12-01",
    "place": "Portugal",
    "nominal": 1156,
    "real": 1425
  },
  {
    "date": "2020-12-01",
    "place": "Lisboa",
    "nominal": 2990,
    "real": 3686
  },
  {
    "date": "2020-12-01",
    "place": "Porto",
    "nominal": 2023,
    "real": 2494
  },
  {
    "date": "2020-12-01",
    "place": "Coimbra",
    "nominal": 1205,
    "real": 1485
  },
  {
    "date": "2021-01-01",
    "place": "Portugal",
    "nominal": 1170,
    "real": 1447
  },
  {
    "date": "2021-01-01",
    "place": "Lisboa",
    "nominal": 2990,
    "real": 3697
  },
  {
    "date": "2021-01-01",
    "place": "Porto",
    "nominal": 2060,
    "real": 2547
  },
  {
    "date": "2021-01-01",
    "place": "Coimbra",
    "nominal": 1219,
    "real": 1507
  },
  {
    "date": "2021-02-01",
    "place": "Portugal",
    "nominal": 1174,
    "real": 1458
  },
  {
    "date": "2021-02-01",
    "place": "Lisboa",
    "nominal": 2952,
    "real": 3667
  },
  {
    "date": "2021-02-01",
    "place": "Porto",
    "nominal": 2000,
    "real": 2484
  },
  {
    "date": "2021-02-01",
    "place": "Coimbra",
    "nominal": 1227,
    "real": 1524
  },
  {
    "date": "2021-03-01",
    "place": "Portugal",
    "nominal": 1187,
    "real": 1454
  },
  {
    "date": "2021-03-01",
    "place": "Lisboa",
    "nominal": 3013,
    "real": 3691
  },
  {
    "date": "2021-03-01",
    "place": "Porto",
    "nominal": 1984,
    "real": 2430
  },
  {
    "date": "2021-03-01",
    "place": "Coimbra",
    "nominal": 1204,
    "real": 1475
  },
  {
    "date": "2021-04-01",
    "place": "Portugal",
    "nominal": 1200,
    "real": 1464
  },
  {
    "date": "2021-04-01",
    "place": "Lisboa",
    "nominal": 3053,
    "real": 3724
  },
  {
    "date": "2021-04-01",
    "place": "Porto",
    "nominal": 2015,
    "real": 2458
  },
  {
    "date": "2021-04-01",
    "place": "Coimbra",
    "nominal": 1179,
    "real": 1438
  },
  {
    "date": "2021-05-01",
    "place": "Portugal",
    "nominal": 1212,
    "real": 1475
  },
  {
    "date": "2021-05-01",
    "place": "Lisboa",
    "nominal": 3081,
    "real": 3749
  },
  {
    "date": "2021-05-01",
    "place": "Porto",
    "nominal": 2080,
    "real": 2531
  },
  {
    "date": "2021-05-01",
    "place": "Coimbra",
    "nominal": 1194,
    "real": 1453
  },
  {
    "date": "2021-06-01",
    "place": "Portugal",
    "nominal": 1215,
    "real": 1476
  },
  {
    "date": "2021-06-01",
    "place": "Lisboa",
    "nominal": 3092,
    "real": 3757
  },
  {
    "date": "2021-06-01",
    "place": "Porto",
    "nominal": 2074,
    "real": 2520
  },
  {
    "date": "2021-06-01",
    "place": "Coimbra",
    "nominal": 1196,
    "real": 1453
  },
  {
    "date": "2021-07-01",
    "place": "Portugal",
    "nominal": 1221,
    "real": 1489
  },
  {
    "date": "2021-07-01",
    "place": "Lisboa",
    "nominal": 3094,
    "real": 3773
  },
  {
    "date": "2021-07-01",
    "place": "Porto",
    "nominal": 2076,
    "real": 2531
  },
  {
    "date": "2021-07-01",
    "place": "Coimbra",
    "nominal": 1200,
    "real": 1463
  },
  {
    "date": "2021-08-01",
    "place": "Portugal",
    "nominal": 1221,
    "real": 1492
  },
  {
    "date": "2021-08-01",
    "place": "Lisboa",
    "nominal": 3114,
    "real": 3805
  },
  {
    "date": "2021-08-01",
    "place": "Porto",
    "nominal": 2081,
    "real": 2542
  },
  {
    "date": "2021-08-01",
    "place": "Coimbra",
    "nominal": 1200,
    "real": 1466
  },
  {
    "date": "2021-09-01",
    "place": "Portugal",
    "nominal": 1236,
    "real": 1496
  },
  {
    "date": "2021-09-01",
    "place": "Lisboa",
    "nominal": 3154,
    "real": 3818
  },
  {
    "date": "2021-09-01",
    "place": "Porto",
    "nominal": 2104,
    "real": 2547
  },
  {
    "date": "2021-09-01",
    "place": "Coimbra",
    "nominal": 1220,
    "real": 1477
  },
  {
    "date": "2021-10-01",
    "place": "Portugal",
    "nominal": 1251,
    "real": 1508
  },
  {
    "date": "2021-10-01",
    "place": "Lisboa",
    "nominal": 3145,
    "real": 3790
  },
  {
    "date": "2021-10-01",
    "place": "Porto",
    "nominal": 2092,
    "real": 2521
  },
  {
    "date": "2021-10-01",
    "place": "Coimbra",
    "nominal": 1286,
    "real": 1550
  },
  {
    "date": "2021-11-01",
    "place": "Portugal",
    "nominal": 1272,
    "real": 1526
  },
  {
    "date": "2021-11-01",
    "place": "Lisboa",
    "nominal": 3165,
    "real": 3798
  },
  {
    "date": "2021-11-01",
    "place": "Porto",
    "nominal": 2088,
    "real": 2505
  },
  {
    "date": "2021-11-01",
    "place": "Coimbra",
    "nominal": 1277,
    "real": 1532
  },
  {
    "date": "2021-12-01",
    "place": "Portugal",
    "nominal": 1285,
    "real": 1542
  },
  {
    "date": "2021-12-01",
    "place": "Lisboa",
    "nominal": 3215,
    "real": 3857
  },
  {
    "date": "2021-12-01",
    "place": "Porto",
    "nominal": 2116,
    "real": 2539
  },
  {
    "date": "2021-12-01",
    "place": "Coimbra",
    "nominal": 1222,
    "real": 1466
  },
  {
    "date": "2022-01-01",
    "place": "Portugal",
    "nominal": 1292,
    "real": 1546
  },
  {
    "date": "2022-01-01",
    "place": "Lisboa",
    "nominal": 3277,
    "real": 3921
  },
  {
    "date": "2022-01-01",
    "place": "Porto",
    "nominal": 2147,
    "real": 2569
  },
  {
    "date": "2022-01-01",
    "place": "Coimbra",
    "nominal": 1233,
    "real": 1475
  },
  {
    "date": "2022-02-01",
    "place": "Portugal",
    "nominal": 1314,
    "real": 1566
  },
  {
    "date": "2022-02-01",
    "place": "Lisboa",
    "nominal": 3363,
    "real": 4009
  },
  {
    "date": "2022-02-01",
    "place": "Porto",
    "nominal": 2208,
    "real": 2632
  },
  {
    "date": "2022-02-01",
    "place": "Coimbra",
    "nominal": 1299,
    "real": 1549
  },
  {
    "date": "2022-03-01",
    "place": "Portugal",
    "nominal": 1331,
    "real": 1548
  },
  {
    "date": "2022-03-01",
    "place": "Lisboa",
    "nominal": 3359,
    "real": 3906
  },
  {
    "date": "2022-03-01",
    "place": "Porto",
    "nominal": 2261,
    "real": 2629
  },
  {
    "date": "2022-03-01",
    "place": "Coimbra",
    "nominal": 1313,
    "real": 1527
  },
  {
    "date": "2022-04-01",
    "place": "Portugal",
    "nominal": 1356,
    "real": 1543
  },
  {
    "date": "2022-04-01",
    "place": "Lisboa",
    "nominal": 3378,
    "real": 3844
  },
  {
    "date": "2022-04-01",
    "place": "Porto",
    "nominal": 2307,
    "real": 2625
  },
  {
    "date": "2022-04-01",
    "place": "Coimbra",
    "nominal": 1323,
    "real": 1505
  },
  {
    "date": "2022-05-01",
    "place": "Portugal",
    "nominal": 1380,
    "real": 1555
  },
  {
    "date": "2022-05-01",
    "place": "Lisboa",
    "nominal": 3377,
    "real": 3805
  },
  {
    "date": "2022-05-01",
    "place": "Porto",
    "nominal": 2350,
    "real": 2648
  },
  {
    "date": "2022-05-01",
    "place": "Coimbra",
    "nominal": 1331,
    "real": 1500
  },
  {
    "date": "2022-06-01",
    "place": "Portugal",
    "nominal": 1407,
    "real": 1572
  },
  {
    "date": "2022-06-01",
    "place": "Lisboa",
    "nominal": 3429,
    "real": 3832
  },
  {
    "date": "2022-06-01",
    "place": "Porto",
    "nominal": 2342,
    "real": 2617
  },
  {
    "date": "2022-06-01",
    "place": "Coimbra",
    "nominal": 1355,
    "real": 1514
  },
  {
    "date": "2022-07-01",
    "place": "Portugal",
    "nominal": 1417,
    "real": 1584
  },
  {
    "date": "2022-07-01",
    "place": "Lisboa",
    "nominal": 3484,
    "real": 3895
  },
  {
    "date": "2022-07-01",
    "place": "Porto",
    "nominal": 2327,
    "real": 2602
  },
  {
    "date": "2022-07-01",
    "place": "Coimbra",
    "nominal": 1407,
    "real": 1573
  },
  {
    "date": "2022-08-01",
    "place": "Portugal",
    "nominal": 1414,
    "real": 1586
  },
  {
    "date": "2022-08-01",
    "place": "Lisboa",
    "nominal": 3471,
    "real": 3893
  },
  {
    "date": "2022-08-01",
    "place": "Porto",
    "nominal": 2336,
    "real": 2620
  },
  {
    "date": "2022-08-01",
    "place": "Coimbra",
    "nominal": 1390,
    "real": 1559
  },
  {
    "date": "2022-09-01",
    "place": "Portugal",
    "nominal": 1429,
    "real": 1583
  },
  {
    "date": "2022-09-01",
    "place": "Lisboa",
    "nominal": 3513,
    "real": 3892
  },
  {
    "date": "2022-09-01",
    "place": "Porto",
    "nominal": 2434,
    "real": 2697
  },
  {
    "date": "2022-09-01",
    "place": "Coimbra",
    "nominal": 1404,
    "real": 1555
  },
  {
    "date": "2022-10-01",
    "place": "Portugal",
    "nominal": 1420,
    "real": 1554
  },
  {
    "date": "2022-10-01",
    "place": "Lisboa",
    "nominal": 3536,
    "real": 3869
  },
  {
    "date": "2022-10-01",
    "place": "Porto",
    "nominal": 2486,
    "real": 2720
  },
  {
    "date": "2022-10-01",
    "place": "Coimbra",
    "nominal": 1380,
    "real": 1510
  },
  {
    "date": "2022-11-01",
    "place": "Portugal",
    "nominal": 1449,
    "real": 1582
  },
  {
    "date": "2022-11-01",
    "place": "Lisboa",
    "nominal": 3671,
    "real": 4007
  },
  {
    "date": "2022-11-01",
    "place": "Porto",
    "nominal": 2617,
    "real": 2856
  },
  {
    "date": "2022-11-01",
    "place": "Coimbra",
    "nominal": 1471,
    "real": 1606
  },
  {
    "date": "2022-12-01",
    "place": "Portugal",
    "nominal": 1458,
    "real": 1596
  },
  {
    "date": "2022-12-01",
    "place": "Lisboa",
    "nominal": 3731,
    "real": 4084
  },
  {
    "date": "2022-12-01",
    "place": "Porto",
    "nominal": 2646,
    "real": 2897
  },
  {
    "date": "2022-12-01",
    "place": "Coimbra",
    "nominal": 1503,
    "real": 1645
  },
  {
    "date": "2023-01-01",
    "place": "Portugal",
    "nominal": 1485,
    "real": 1640
  },
  {
    "date": "2023-01-01",
    "place": "Lisboa",
    "nominal": 3770,
    "real": 4163
  },
  {
    "date": "2023-01-01",
    "place": "Porto",
    "nominal": 2667,
    "real": 2945
  },
  {
    "date": "2023-01-01",
    "place": "Coimbra",
    "nominal": 1540,
    "real": 1700
  },
  {
    "date": "2023-02-01",
    "place": "Portugal",
    "nominal": 1478,
    "real": 1628
  },
  {
    "date": "2023-02-01",
    "place": "Lisboa",
    "nominal": 3756,
    "real": 4136
  },
  {
    "date": "2023-02-01",
    "place": "Porto",
    "nominal": 2575,
    "real": 2836
  },
  {
    "date": "2023-02-01",
    "place": "Coimbra",
    "nominal": 1452,
    "real": 1599
  },
  {
    "date": "2023-03-01",
    "place": "Portugal",
    "nominal": 1483,
    "real": 1605
  },
  {
    "date": "2023-03-01",
    "place": "Lisboa",
    "nominal": 3657,
    "real": 3958
  },
  {
    "date": "2023-03-01",
    "place": "Porto",
    "nominal": 2500,
    "real": 2706
  },
  {
    "date": "2023-03-01",
    "place": "Coimbra",
    "nominal": 1418,
    "real": 1535
  },
  {
    "date": "2023-04-01",
    "place": "Portugal",
    "nominal": 1491,
    "real": 1605
  },
  {
    "date": "2023-04-01",
    "place": "Lisboa",
    "nominal": 3636,
    "real": 3914
  },
  {
    "date": "2023-04-01",
    "place": "Porto",
    "nominal": 2390,
    "real": 2573
  },
  {
    "date": "2023-04-01",
    "place": "Coimbra",
    "nominal": 1269,
    "real": 1366
  },
  {
    "date": "2023-05-01",
    "place": "Portugal",
    "nominal": 1510,
    "real": 1636
  },
  {
    "date": "2023-05-01",
    "place": "Lisboa",
    "nominal": 3662,
    "real": 3968
  },
  {
    "date": "2023-05-01",
    "place": "Porto",
    "nominal": 2408,
    "real": 2609
  },
  {
    "date": "2023-05-01",
    "place": "Coimbra",
    "nominal": 1410,
    "real": 1528
  },
  {
    "date": "2023-06-01",
    "place": "Portugal",
    "nominal": 1518,
    "real": 1641
  },
  {
    "date": "2023-06-01",
    "place": "Lisboa",
    "nominal": 3708,
    "real": 4008
  },
  {
    "date": "2023-06-01",
    "place": "Porto",
    "nominal": 2455,
    "real": 2654
  },
  {
    "date": "2023-06-01",
    "place": "Coimbra",
    "nominal": 1476,
    "real": 1595
  },
  {
    "date": "2023-07-01",
    "place": "Portugal",
    "nominal": 1525,
    "real": 1654
  },
  {
    "date": "2023-07-01",
    "place": "Lisboa",
    "nominal": 3712,
    "real": 4027
  },
  {
    "date": "2023-07-01",
    "place": "Porto",
    "nominal": 2502,
    "real": 2714
  },
  {
    "date": "2023-07-01",
    "place": "Coimbra",
    "nominal": 1492,
    "real": 1618
  },
  {
    "date": "2023-08-01",
    "place": "Portugal",
    "nominal": 1538,
    "real": 1663
  },
  {
    "date": "2023-08-01",
    "place": "Lisboa",
    "nominal": 3736,
    "real": 4040
  },
  {
    "date": "2023-08-01",
    "place": "Porto",
    "nominal": 2537,
    "real": 2743
  },
  {
    "date": "2023-08-01",
    "place": "Coimbra",
    "nominal": 1474,
    "real": 1594
  },
  {
    "date": "2023-09-01",
    "place": "Portugal",
    "nominal": 1541,
    "real": 1648
  },
  {
    "date": "2023-09-01",
    "place": "Lisboa",
    "nominal": 3728,
    "real": 3988
  },
  {
    "date": "2023-09-01",
    "place": "Porto",
    "nominal": 2520,
    "real": 2695
  },
  {
    "date": "2023-09-01",
    "place": "Coimbra",
    "nominal": 1474,
    "real": 1577
  },
  {
    "date": "2023-10-01",
    "place": "Portugal",
    "nominal": 1536,
    "real": 1646
  },
  {
    "date": "2023-10-01",
    "place": "Lisboa",
    "nominal": 3699,
    "real": 3964
  },
  {
    "date": "2023-10-01",
    "place": "Porto",
    "nominal": 2482,
    "real": 2660
  },
  {
    "date": "2023-10-01",
    "place": "Coimbra",
    "nominal": 1495,
    "real": 1602
  },
  {
    "date": "2023-11-01",
    "place": "Portugal",
    "nominal": 1530,
    "real": 1645
  },
  {
    "date": "2023-11-01",
    "place": "Lisboa",
    "nominal": 3667,
    "real": 3942
  },
  {
    "date": "2023-11-01",
    "place": "Porto",
    "nominal": 2328,
    "real": 2502
  },
  {
    "date": "2023-11-01",
    "place": "Coimbra",
    "nominal": 1493,
    "real": 1605
  },
  {
    "date": "2023-12-01",
    "place": "Portugal",
    "nominal": 1536,
    "real": 1658
  },
  {
    "date": "2023-12-01",
    "place": "Lisboa",
    "nominal": 3646,
    "real": 3935
  },
  {
    "date": "2023-12-01",
    "place": "Porto",
    "nominal": 2344,
    "real": 2530
  },
  {
    "date": "2023-12-01",
    "place": "Coimbra",
    "nominal": 1470,
    "real": 1587
  },
  {
    "date": "2024-01-01",
    "place": "Portugal",
    "nominal": 1550,
    "real": 1673
  },
  {
    "date": "2024-01-01",
    "place": "Lisboa",
    "nominal": 3669,
    "real": 3960
  },
  {
    "date": "2024-01-01",
    "place": "Porto",
    "nominal": 2359,
    "real": 2546
  },
  {
    "date": "2024-01-01",
    "place": "Coimbra",
    "nominal": 1489,
    "real": 1607
  },
  {
    "date": "2024-02-01",
    "place": "Portugal",
    "nominal": 1560,
    "real": 1683
  },
  {
    "date": "2024-02-01",
    "place": "Lisboa",
    "nominal": 3672,
    "real": 3962
  },
  {
    "date": "2024-02-01",
    "place": "Porto",
    "nominal": 2403,
    "real": 2593
  },
  {
    "date": "2024-02-01",
    "place": "Coimbra",
    "nominal": 1500,
    "real": 1618
  },
  {
    "date": "2024-03-01",
    "place": "Portugal",
    "nominal": 1580,
    "real": 1672
  },
  {
    "date": "2024-03-01",
    "place": "Lisboa",
    "nominal": 3675,
    "real": 3889
  },
  {
    "date": "2024-03-01",
    "place": "Porto",
    "nominal": 2427,
    "real": 2568
  },
  {
    "date": "2024-03-01",
    "place": "Coimbra",
    "nominal": 1500,
    "real": 1587
  },
  {
    "date": "2024-04-01",
    "place": "Portugal",
    "nominal": 1596,
    "real": 1681
  },
  {
    "date": "2024-04-01",
    "place": "Lisboa",
    "nominal": 3740,
    "real": 3939
  },
  {
    "date": "2024-04-01",
    "place": "Porto",
    "nominal": 2459,
    "real": 2590
  },
  {
    "date": "2024-04-01",
    "place": "Coimbra",
    "nominal": 1500,
    "real": 1580
  },
  {
    "date": "2024-05-01",
    "place": "Portugal",
    "nominal": 1610,
    "real": 1693
  },
  {
    "date": "2024-05-01",
    "place": "Lisboa",
    "nominal": 3750,
    "real": 3943
  },
  {
    "date": "2024-05-01",
    "place": "Porto",
    "nominal": 2577,
    "real": 2709
  },
  {
    "date": "2024-05-01",
    "place": "Coimbra",
    "nominal": 1472,
    "real": 1548
  },
  {
    "date": "2024-06-01",
    "place": "Portugal",
    "nominal": 1618,
    "real": 1701
  },
  {
    "date": "2024-06-01",
    "place": "Lisboa",
    "nominal": 3782,
    "real": 3977
  },
  {
    "date": "2024-06-01",
    "place": "Porto",
    "nominal": 2605,
    "real": 2739
  },
  {
    "date": "2024-06-01",
    "place": "Coimbra",
    "nominal": 1485,
    "real": 1561
  },
  {
    "date": "2024-07-01",
    "place": "Portugal",
    "nominal": 1638,
    "real": 1733
  },
  {
    "date": "2024-07-01",
    "place": "Lisboa",
    "nominal": 3792,
    "real": 4012
  },
  {
    "date": "2024-07-01",
    "place": "Porto",
    "nominal": 2635,
    "real": 2788
  },
  {
    "date": "2024-07-01",
    "place": "Coimbra",
    "nominal": 1528,
    "real": 1617
  },
  {
    "date": "2024-08-01",
    "place": "Portugal",
    "nominal": 1664,
    "real": 1766
  },
  {
    "date": "2024-08-01",
    "place": "Lisboa",
    "nominal": 3817,
    "real": 4052
  },
  {
    "date": "2024-08-01",
    "place": "Porto",
    "nominal": 2599,
    "real": 2759
  },
  {
    "date": "2024-08-01",
    "place": "Coimbra",
    "nominal": 1542,
    "real": 1637
  },
  {
    "date": "2024-09-01",
    "place": "Portugal",
    "nominal": 1695,
    "real": 1776
  },
  {
    "date": "2024-09-01",
    "place": "Lisboa",
    "nominal": 3821,
    "real": 4004
  },
  {
    "date": "2024-09-01",
    "place": "Porto",
    "nominal": 2597,
    "real": 2722
  },
  {
    "date": "2024-09-01",
    "place": "Coimbra",
    "nominal": 1591,
    "real": 1667
  },
  {
    "date": "2024-10-01",
    "place": "Portugal",
    "nominal": 1721,
    "real": 1802
  },
  {
    "date": "2024-10-01",
    "place": "Lisboa",
    "nominal": 3876,
    "real": 4059
  },
  {
    "date": "2024-10-01",
    "place": "Porto",
    "nominal": 2606,
    "real": 2729
  },
  {
    "date": "2024-10-01",
    "place": "Coimbra",
    "nominal": 1600,
    "real": 1676
  },
  {
    "date": "2024-11-01",
    "place": "Portugal",
    "nominal": 1740,
    "real": 1825
  },
  {
    "date": "2024-11-01",
    "place": "Lisboa",
    "nominal": 3922,
    "real": 4114
  },
  {
    "date": "2024-11-01",
    "place": "Porto",
    "nominal": 2655,
    "real": 2785
  },
  {
    "date": "2024-11-01",
    "place": "Coimbra",
    "nominal": 1637,
    "real": 1717
  },
  {
    "date": "2024-12-01",
    "place": "Portugal",
    "nominal": 1747,
    "real": 1831
  },
  {
    "date": "2024-12-01",
    "place": "Lisboa",
    "nominal": 3974,
    "real": 4164
  },
  {
    "date": "2024-12-01",
    "place": "Porto",
    "nominal": 2665,
    "real": 2793
  },
  {
    "date": "2024-12-01",
    "place": "Coimbra",
    "nominal": 1631,
    "real": 1709
  },
  {
    "date": "2025-01-01",
    "place": "Portugal",
    "nominal": 1774,
    "real": 1867
  },
  {
    "date": "2025-01-01",
    "place": "Lisboa",
    "nominal": 4000,
    "real": 4210
  },
  {
    "date": "2025-01-01",
    "place": "Porto",
    "nominal": 2688,
    "real": 2829
  },
  {
    "date": "2025-01-01",
    "place": "Coimbra",
    "nominal": 1643,
    "real": 1729
  },
  {
    "date": "2025-02-01",
    "place": "Portugal",
    "nominal": 1810,
    "real": 1907
  },
  {
    "date": "2025-02-01",
    "place": "Lisboa",
    "nominal": 4050,
    "real": 4268
  },
  {
    "date": "2025-02-01",
    "place": "Porto",
    "nominal": 2721,
    "real": 2867
  },
  {
    "date": "2025-02-01",
    "place": "Coimbra",
    "nominal": 1692,
    "real": 1783
  },
  {
    "date": "2025-03-01",
    "place": "Portugal",
    "nominal": 1847,
    "real": 1919
  },
  {
    "date": "2025-03-01",
    "place": "Lisboa",
    "nominal": 4108,
    "real": 4268
  },
  {
    "date": "2025-03-01",
    "place": "Porto",
    "nominal": 2800,
    "real": 2909
  },
  {
    "date": "2025-03-01",
    "place": "Coimbra",
    "nominal": 1760,
    "real": 1829
  },
  {
    "date": "2025-04-01",
    "place": "Portugal",
    "nominal": 1866,
    "real": 1925
  },
  {
    "date": "2025-04-01",
    "place": "Lisboa",
    "nominal": 4199,
    "real": 4331
  },
  {
    "date": "2025-04-01",
    "place": "Porto",
    "nominal": 2809,
    "real": 2898
  },
  {
    "date": "2025-04-01",
    "place": "Coimbra",
    "nominal": 1817,
    "real": 1874
  },
  {
    "date": "2025-05-01",
    "place": "Portugal",
    "nominal": 1886,
    "real": 1939
  },
  {
    "date": "2025-05-01",
    "place": "Lisboa",
    "nominal": 4242,
    "real": 4362
  },
  {
    "date": "2025-05-01",
    "place": "Porto",
    "nominal": 2809,
    "real": 2888
  },
  {
    "date": "2025-05-01",
    "place": "Coimbra",
    "nominal": 1826,
    "real": 1877
  },
  {
    "date": "2025-06-01",
    "place": "Portugal",
    "nominal": 1911,
    "real": 1963
  },
  {
    "date": "2025-06-01",
    "place": "Lisboa",
    "nominal": 4266,
    "real": 4382
  },
  {
    "date": "2025-06-01",
    "place": "Porto",
    "nominal": 2836,
    "real": 2913
  },
  {
    "date": "2025-06-01",
    "place": "Coimbra",
    "nominal": 1886,
    "real": 1937
  },
  {
    "date": "2025-07-01",
    "place": "Portugal",
    "nominal": 1945,
    "real": 2005
  },
  {
    "date": "2025-07-01",
    "place": "Lisboa",
    "nominal": 4313,
    "real": 4445
  },
  {
    "date": "2025-07-01",
    "place": "Porto",
    "nominal": 2974,
    "real": 3065
  },
  {
    "date": "2025-07-01",
    "place": "Coimbra",
    "nominal": 1863,
    "real": 1920
  },
  {
    "date": "2025-08-01",
    "place": "Portugal",
    "nominal": 1965,
    "real": 2030
  },
  {
    "date": "2025-08-01",
    "place": "Lisboa",
    "nominal": 4394,
    "real": 4539
  },
  {
    "date": "2025-08-01",
    "place": "Porto",
    "nominal": 3082,
    "real": 3184
  },
  {
    "date": "2025-08-01",
    "place": "Coimbra",
    "nominal": 1885,
    "real": 1947
  },
  {
    "date": "2025-09-01",
    "place": "Portugal",
    "nominal": 1995,
    "real": 2042
  },
  {
    "date": "2025-09-01",
    "place": "Lisboa",
    "nominal": 4432,
    "real": 4536
  },
  {
    "date": "2025-09-01",
    "place": "Porto",
    "nominal": 3093,
    "real": 3165
  },
  {
    "date": "2025-09-01",
    "place": "Coimbra",
    "nominal": 1884,
    "real": 1928
  },
  {
    "date": "2025-10-01",
    "place": "Portugal",
    "nominal": 2025,
    "real": 2072
  },
  {
    "date": "2025-10-01",
    "place": "Lisboa",
    "nominal": 4444,
    "real": 4548
  },
  {
    "date": "2025-10-01",
    "place": "Porto",
    "nominal": 3116,
    "real": 3189
  },
  {
    "date": "2025-10-01",
    "place": "Coimbra",
    "nominal": 1884,
    "real": 1928
  },
  {
    "date": "2025-11-01",
    "place": "Portugal",
    "nominal": 2060,
    "real": 2114
  },
  {
    "date": "2025-11-01",
    "place": "Lisboa",
    "nominal": 4498,
    "real": 4616
  },
  {
    "date": "2025-11-01",
    "place": "Porto",
    "nominal": 3081,
    "real": 3162
  },
  {
    "date": "2025-11-01",
    "place": "Coimbra",
    "nominal": 1897,
    "real": 1947
  },
  {
    "date": "2025-12-01",
    "place": "Portugal",
    "nominal": 2081,
    "real": 2134
  },
  {
    "date": "2025-12-01",
    "place": "Lisboa",
    "nominal": 4558,
    "real": 4674
  },
  {
    "date": "2025-12-01",
    "place": "Porto",
    "nominal": 3118,
    "real": 3197
  },
  {
    "date": "2025-12-01",
    "place": "Coimbra",
    "nominal": 1900,
    "real": 1948
  },
  {
    "date": "2026-01-01",
    "place": "Portugal",
    "nominal": 2105,
    "real": 2174
  },
  {
    "date": "2026-01-01",
    "place": "Lisboa",
    "nominal": 4639,
    "real": 4791
  },
  {
    "date": "2026-01-01",
    "place": "Porto",
    "nominal": 3090,
    "real": 3191
  },
  {
    "date": "2026-01-01",
    "place": "Coimbra",
    "nominal": 1921,
    "real": 1984
  },
  {
    "date": "2026-02-01",
    "place": "Portugal",
    "nominal": 2122,
    "real": 2190
  },
  {
    "date": "2026-02-01",
    "place": "Lisboa",
    "nominal": 4640,
    "real": 4789
  },
  {
    "date": "2026-02-01",
    "place": "Porto",
    "nominal": 3159,
    "real": 3260
  },
  {
    "date": "2026-02-01",
    "place": "Coimbra",
    "nominal": 1909,
    "real": 1970
  },
  {
    "date": "2026-03-01",
    "place": "Portugal",
    "nominal": 2151,
    "real": 2176
  },
  {
    "date": "2026-03-01",
    "place": "Lisboa",
    "nominal": 4621,
    "real": 4674
  },
  {
    "date": "2026-03-01",
    "place": "Porto",
    "nominal": 3247,
    "real": 3285
  },
  {
    "date": "2026-03-01",
    "place": "Coimbra",
    "nominal": 1936,
    "real": 1958
  },
  {
    "date": "2026-04-01",
    "place": "Portugal",
    "nominal": 2174,
    "real": 2170
  },
  {
    "date": "2026-04-01",
    "place": "Lisboa",
    "nominal": 4641,
    "real": 4632
  },
  {
    "date": "2026-04-01",
    "place": "Porto",
    "nominal": 3294,
    "real": 3288
  },
  {
    "date": "2026-04-01",
    "place": "Coimbra",
    "nominal": 1950,
    "real": 1946
  },
  {
    "date": "2026-05-01",
    "place": "Portugal",
    "nominal": 2208,
    "real": 2198
  },
  {
    "date": "2026-05-01",
    "place": "Lisboa",
    "nominal": 4717,
    "real": 4696
  },
  {
    "date": "2026-05-01",
    "place": "Porto",
    "nominal": 3300,
    "real": 3286
  },
  {
    "date": "2026-05-01",
    "place": "Coimbra",
    "nominal": 1992,
    "real": 1983
  },
  {
    "date": "2026-06-01",
    "place": "Portugal",
    "nominal": 2228,
    "real": 2217
  },
  {
    "date": "2026-06-01",
    "place": "Lisboa",
    "nominal": 4800,
    "real": 4776
  },
  {
    "date": "2026-06-01",
    "place": "Porto",
    "nominal": 3332,
    "real": 3316
  },
  {
    "date": "2026-06-01",
    "place": "Coimbra",
    "nominal": 2025,
    "real": 2015
  },
  {
    "date": "2026-07-01",
    "place": "Portugal",
    "nominal": 2240,
    "real": 2241
  },
  {
    "date": "2026-07-01",
    "place": "Lisboa",
    "nominal": 4813,
    "real": 4815
  },
  {
    "date": "2026-07-01",
    "place": "Porto",
    "nominal": 3356,
    "real": 3357
  },
  {
    "date": "2026-07-01",
    "place": "Coimbra",
    "nominal": 2073,
    "real": 2074
  },
  {
    "date": "2026-08-01",
    "place": "Portugal",
    "nominal": 2254,
    "real": 2254
  },
  {
    "date": "2026-08-01",
    "place": "Lisboa",
    "nominal": 4771,
    "real": 4771
  },
  {
    "date": "2026-08-01",
    "place": "Porto",
    "nominal": 3333,
    "real": 3333
  },
  {
    "date": "2026-08-01",
    "place": "Coimbra",
    "nominal": 2100,
    "real": 2100
  }
]

/** INE, valor mediano das vendas nos últimos 12 meses (€/m²). Real: preços dos 12 meses até março de 2026. */
export const medianSales: readonly MedianSaleDatum[] = [
  {
    "quarter": "2016-Q1",
    "date": "2016-01-01",
    "place": "Portugal",
    "nominal": 830,
    "real": 1028,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2016-Q1",
    "date": "2016-01-01",
    "place": "Lisboa",
    "nominal": 1875,
    "real": 2323,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2016-Q1",
    "date": "2016-01-01",
    "place": "Porto",
    "nominal": 1088,
    "real": 1348,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2016-Q1",
    "date": "2016-01-01",
    "place": "Coimbra",
    "nominal": 1045,
    "real": 1295,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2016-Q2",
    "date": "2016-04-01",
    "place": "Portugal",
    "nominal": 842,
    "real": 1042,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2016-Q2",
    "date": "2016-04-01",
    "place": "Lisboa",
    "nominal": 1938,
    "real": 2398,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2016-Q2",
    "date": "2016-04-01",
    "place": "Porto",
    "nominal": 1099,
    "real": 1360,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2016-Q2",
    "date": "2016-04-01",
    "place": "Coimbra",
    "nominal": 1076,
    "real": 1331,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2016-Q3",
    "date": "2016-07-01",
    "place": "Portugal",
    "nominal": 855,
    "real": 1056,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2016-Q3",
    "date": "2016-07-01",
    "place": "Lisboa",
    "nominal": 2005,
    "real": 2477,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2016-Q3",
    "date": "2016-07-01",
    "place": "Porto",
    "nominal": 1099,
    "real": 1358,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2016-Q3",
    "date": "2016-07-01",
    "place": "Coimbra",
    "nominal": 1073,
    "real": 1326,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2016-Q4",
    "date": "2016-10-01",
    "place": "Portugal",
    "nominal": 866,
    "real": 1068,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2016-Q4",
    "date": "2016-10-01",
    "place": "Lisboa",
    "nominal": 2065,
    "real": 2546,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2016-Q4",
    "date": "2016-10-01",
    "place": "Porto",
    "nominal": 1111,
    "real": 1370,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2016-Q4",
    "date": "2016-10-01",
    "place": "Coimbra",
    "nominal": 1092,
    "real": 1346,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2017-Q1",
    "date": "2017-01-01",
    "place": "Portugal",
    "nominal": 881,
    "real": 1082,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2017-Q1",
    "date": "2017-01-01",
    "place": "Lisboa",
    "nominal": 2143,
    "real": 2633,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2017-Q1",
    "date": "2017-01-01",
    "place": "Porto",
    "nominal": 1124,
    "real": 1381,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2017-Q1",
    "date": "2017-01-01",
    "place": "Coimbra",
    "nominal": 1117,
    "real": 1372,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2017-Q2",
    "date": "2017-04-01",
    "place": "Portugal",
    "nominal": 896,
    "real": 1097,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2017-Q2",
    "date": "2017-04-01",
    "place": "Lisboa",
    "nominal": 2231,
    "real": 2731,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2017-Q2",
    "date": "2017-04-01",
    "place": "Porto",
    "nominal": 1171,
    "real": 1434,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2017-Q2",
    "date": "2017-04-01",
    "place": "Coimbra",
    "nominal": 1101,
    "real": 1348,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2017-Q3",
    "date": "2017-07-01",
    "place": "Portugal",
    "nominal": 912,
    "real": 1113,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2017-Q3",
    "date": "2017-07-01",
    "place": "Lisboa",
    "nominal": 2315,
    "real": 2826,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2017-Q3",
    "date": "2017-07-01",
    "place": "Porto",
    "nominal": 1254,
    "real": 1531,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2017-Q3",
    "date": "2017-07-01",
    "place": "Coimbra",
    "nominal": 1115,
    "real": 1361,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2017-Q4",
    "date": "2017-10-01",
    "place": "Portugal",
    "nominal": 932,
    "real": 1134,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2017-Q4",
    "date": "2017-10-01",
    "place": "Lisboa",
    "nominal": 2438,
    "real": 2965,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2017-Q4",
    "date": "2017-10-01",
    "place": "Porto",
    "nominal": 1307,
    "real": 1590,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2017-Q4",
    "date": "2017-10-01",
    "place": "Coimbra",
    "nominal": 1165,
    "real": 1417,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2018-Q1",
    "date": "2018-01-01",
    "place": "Portugal",
    "nominal": 950,
    "real": 1153,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2018-Q1",
    "date": "2018-01-01",
    "place": "Lisboa",
    "nominal": 2581,
    "real": 3133,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2018-Q1",
    "date": "2018-01-01",
    "place": "Porto",
    "nominal": 1379,
    "real": 1674,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2018-Q1",
    "date": "2018-01-01",
    "place": "Coimbra",
    "nominal": 1179,
    "real": 1431,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2018-Q2",
    "date": "2018-04-01",
    "place": "Portugal",
    "nominal": 969,
    "real": 1173,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2018-Q2",
    "date": "2018-04-01",
    "place": "Lisboa",
    "nominal": 2753,
    "real": 3334,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2018-Q2",
    "date": "2018-04-01",
    "place": "Porto",
    "nominal": 1460,
    "real": 1768,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2018-Q2",
    "date": "2018-04-01",
    "place": "Coimbra",
    "nominal": 1185,
    "real": 1435,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2018-Q3",
    "date": "2018-07-01",
    "place": "Portugal",
    "nominal": 984,
    "real": 1188,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2018-Q3",
    "date": "2018-07-01",
    "place": "Lisboa",
    "nominal": 2877,
    "real": 3472,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2018-Q3",
    "date": "2018-07-01",
    "place": "Porto",
    "nominal": 1525,
    "real": 1840,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2018-Q3",
    "date": "2018-07-01",
    "place": "Coimbra",
    "nominal": 1208,
    "real": 1458,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2018-Q4",
    "date": "2018-10-01",
    "place": "Portugal",
    "nominal": 996,
    "real": 1200,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2018-Q4",
    "date": "2018-10-01",
    "place": "Lisboa",
    "nominal": 3010,
    "real": 3625,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2018-Q4",
    "date": "2018-10-01",
    "place": "Porto",
    "nominal": 1612,
    "real": 1941,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2018-Q4",
    "date": "2018-10-01",
    "place": "Coimbra",
    "nominal": 1186,
    "real": 1428,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2019-Q1",
    "date": "2019-01-01",
    "place": "Portugal",
    "nominal": 1011,
    "real": 1215,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2019-Q1",
    "date": "2019-01-01",
    "place": "Lisboa",
    "nominal": 3111,
    "real": 3740,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2019-Q1",
    "date": "2019-01-01",
    "place": "Porto",
    "nominal": 1682,
    "real": 2022,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2019-Q1",
    "date": "2019-01-01",
    "place": "Coimbra",
    "nominal": 1186,
    "real": 1426,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2019-Q2",
    "date": "2019-04-01",
    "place": "Portugal",
    "nominal": 1031,
    "real": 1238,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2019-Q2",
    "date": "2019-04-01",
    "place": "Lisboa",
    "nominal": 3154,
    "real": 3786,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2019-Q2",
    "date": "2019-04-01",
    "place": "Porto",
    "nominal": 1762,
    "real": 2115,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2019-Q2",
    "date": "2019-04-01",
    "place": "Coimbra",
    "nominal": 1220,
    "real": 1465,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2019-Q3",
    "date": "2019-07-01",
    "place": "Portugal",
    "nominal": 1054,
    "real": 1266,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2019-Q3",
    "date": "2019-07-01",
    "place": "Lisboa",
    "nominal": 3205,
    "real": 3849,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2019-Q3",
    "date": "2019-07-01",
    "place": "Porto",
    "nominal": 1802,
    "real": 2164,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2019-Q3",
    "date": "2019-07-01",
    "place": "Coimbra",
    "nominal": 1227,
    "real": 1474,
    "method": "2018",
    "novos": null,
    "existentes": null
  },
  {
    "quarter": "2019-Q4",
    "date": "2019-10-01",
    "place": "Portugal",
    "nominal": 1094,
    "real": 1313,
    "method": "2022",
    "novos": 1284,
    "existentes": 1063
  },
  {
    "quarter": "2019-Q4",
    "date": "2019-10-01",
    "place": "Lisboa",
    "nominal": 3286,
    "real": 3944,
    "method": "2022",
    "novos": 4257,
    "existentes": 3165
  },
  {
    "quarter": "2019-Q4",
    "date": "2019-10-01",
    "place": "Porto",
    "nominal": 1856,
    "real": 2228,
    "method": "2022",
    "novos": 2469,
    "existentes": 1718
  },
  {
    "quarter": "2019-Q4",
    "date": "2019-10-01",
    "place": "Coimbra",
    "nominal": 1254,
    "real": 1505,
    "method": "2022",
    "novos": 1697,
    "existentes": 1207
  },
  {
    "quarter": "2020-Q1",
    "date": "2020-01-01",
    "place": "Portugal",
    "nominal": 1127,
    "real": 1351,
    "method": "2022",
    "novos": 1316,
    "existentes": 1096
  },
  {
    "quarter": "2020-Q1",
    "date": "2020-01-01",
    "place": "Lisboa",
    "nominal": 3375,
    "real": 4047,
    "method": "2022",
    "novos": 4654,
    "existentes": 3227
  },
  {
    "quarter": "2020-Q1",
    "date": "2020-01-01",
    "place": "Porto",
    "nominal": 1880,
    "real": 2254,
    "method": "2022",
    "novos": 2418,
    "existentes": 1747
  },
  {
    "quarter": "2020-Q1",
    "date": "2020-01-01",
    "place": "Coimbra",
    "nominal": 1284,
    "real": 1540,
    "method": "2022",
    "novos": 1730,
    "existentes": 1224
  },
  {
    "quarter": "2020-Q2",
    "date": "2020-04-01",
    "place": "Portugal",
    "nominal": 1146,
    "real": 1375,
    "method": "2022",
    "novos": 1334,
    "existentes": 1111
  },
  {
    "quarter": "2020-Q2",
    "date": "2020-04-01",
    "place": "Lisboa",
    "nominal": 3414,
    "real": 4096,
    "method": "2022",
    "novos": 4782,
    "existentes": 3254
  },
  {
    "quarter": "2020-Q2",
    "date": "2020-04-01",
    "place": "Porto",
    "nominal": 1911,
    "real": 2293,
    "method": "2022",
    "novos": 2374,
    "existentes": 1782
  },
  {
    "quarter": "2020-Q2",
    "date": "2020-04-01",
    "place": "Coimbra",
    "nominal": 1302,
    "real": 1562,
    "method": "2022",
    "novos": 1699,
    "existentes": 1239
  },
  {
    "quarter": "2020-Q3",
    "date": "2020-07-01",
    "place": "Portugal",
    "nominal": 1167,
    "real": 1400,
    "method": "2022",
    "novos": 1377,
    "existentes": 1126
  },
  {
    "quarter": "2020-Q3",
    "date": "2020-07-01",
    "place": "Lisboa",
    "nominal": 3402,
    "real": 4082,
    "method": "2022",
    "novos": 4727,
    "existentes": 3241
  },
  {
    "quarter": "2020-Q3",
    "date": "2020-07-01",
    "place": "Porto",
    "nominal": 2009,
    "real": 2411,
    "method": "2022",
    "novos": 2521,
    "existentes": 1819
  },
  {
    "quarter": "2020-Q3",
    "date": "2020-07-01",
    "place": "Coimbra",
    "nominal": 1343,
    "real": 1611,
    "method": "2022",
    "novos": 1755,
    "existentes": 1277
  },
  {
    "quarter": "2020-Q4",
    "date": "2020-10-01",
    "place": "Portugal",
    "nominal": 1190,
    "real": 1429,
    "method": "2022",
    "novos": 1416,
    "existentes": 1146
  },
  {
    "quarter": "2020-Q4",
    "date": "2020-10-01",
    "place": "Lisboa",
    "nominal": 3415,
    "real": 4099,
    "method": "2022",
    "novos": 4667,
    "existentes": 3267
  },
  {
    "quarter": "2020-Q4",
    "date": "2020-10-01",
    "place": "Porto",
    "nominal": 2112,
    "real": 2535,
    "method": "2022",
    "novos": 2588,
    "existentes": 1866
  },
  {
    "quarter": "2020-Q4",
    "date": "2020-10-01",
    "place": "Coimbra",
    "nominal": 1333,
    "real": 1600,
    "method": "2022",
    "novos": 1804,
    "existentes": 1275
  },
  {
    "quarter": "2021-Q1",
    "date": "2021-01-01",
    "place": "Portugal",
    "nominal": 1197,
    "real": 1435,
    "method": "2022",
    "novos": 1420,
    "existentes": 1150
  },
  {
    "quarter": "2021-Q1",
    "date": "2021-01-01",
    "place": "Lisboa",
    "nominal": 3333,
    "real": 3997,
    "method": "2022",
    "novos": 4414,
    "existentes": 3214
  },
  {
    "quarter": "2021-Q1",
    "date": "2021-01-01",
    "place": "Porto",
    "nominal": 2200,
    "real": 2638,
    "method": "2022",
    "novos": 2728,
    "existentes": 1904
  },
  {
    "quarter": "2021-Q1",
    "date": "2021-01-01",
    "place": "Coimbra",
    "nominal": 1343,
    "real": 1611,
    "method": "2022",
    "novos": 1666,
    "existentes": 1286
  },
  {
    "quarter": "2021-Q2",
    "date": "2021-04-01",
    "place": "Portugal",
    "nominal": 1218,
    "real": 1458,
    "method": "2022",
    "novos": 1447,
    "existentes": 1172
  },
  {
    "quarter": "2021-Q2",
    "date": "2021-04-01",
    "place": "Lisboa",
    "nominal": 3347,
    "real": 4006,
    "method": "2022",
    "novos": 4335,
    "existentes": 3250
  },
  {
    "quarter": "2021-Q2",
    "date": "2021-04-01",
    "place": "Porto",
    "nominal": 2208,
    "real": 2643,
    "method": "2022",
    "novos": 2714,
    "existentes": 1898
  },
  {
    "quarter": "2021-Q2",
    "date": "2021-04-01",
    "place": "Coimbra",
    "nominal": 1354,
    "real": 1621,
    "method": "2022",
    "novos": 1690,
    "existentes": 1300
  },
  {
    "quarter": "2021-Q3",
    "date": "2021-07-01",
    "place": "Portugal",
    "nominal": 1251,
    "real": 1492,
    "method": "2022",
    "novos": 1479,
    "existentes": 1208
  },
  {
    "quarter": "2021-Q3",
    "date": "2021-07-01",
    "place": "Lisboa",
    "nominal": 3437,
    "real": 4098,
    "method": "2022",
    "novos": 4603,
    "existentes": 3333
  },
  {
    "quarter": "2021-Q3",
    "date": "2021-07-01",
    "place": "Porto",
    "nominal": 2246,
    "real": 2678,
    "method": "2022",
    "novos": 2738,
    "existentes": 1967
  },
  {
    "quarter": "2021-Q3",
    "date": "2021-07-01",
    "place": "Coimbra",
    "nominal": 1351,
    "real": 1611,
    "method": "2022",
    "novos": 1628,
    "existentes": 1310
  },
  {
    "quarter": "2021-Q4",
    "date": "2021-10-01",
    "place": "Portugal",
    "nominal": 1297,
    "real": 1537,
    "method": "2022",
    "novos": 1537,
    "existentes": 1250
  },
  {
    "quarter": "2021-Q4",
    "date": "2021-10-01",
    "place": "Lisboa",
    "nominal": 3531,
    "real": 4186,
    "method": "2022",
    "novos": 4715,
    "existentes": 3429
  },
  {
    "quarter": "2021-Q4",
    "date": "2021-10-01",
    "place": "Porto",
    "nominal": 2278,
    "real": 2700,
    "method": "2022",
    "novos": 2753,
    "existentes": 2011
  },
  {
    "quarter": "2021-Q4",
    "date": "2021-10-01",
    "place": "Coimbra",
    "nominal": 1389,
    "real": 1647,
    "method": "2022",
    "novos": 1653,
    "existentes": 1342
  },
  {
    "quarter": "2022-Q1",
    "date": "2022-01-01",
    "place": "Portugal",
    "nominal": 1346,
    "real": 1579,
    "method": "2022",
    "novos": 1607,
    "existentes": 1299
  },
  {
    "quarter": "2022-Q1",
    "date": "2022-01-01",
    "place": "Lisboa",
    "nominal": 3642,
    "real": 4272,
    "method": "2022",
    "novos": 5100,
    "existentes": 3522
  },
  {
    "quarter": "2022-Q1",
    "date": "2022-01-01",
    "place": "Porto",
    "nominal": 2332,
    "real": 2735,
    "method": "2022",
    "novos": 2800,
    "existentes": 2057
  },
  {
    "quarter": "2022-Q1",
    "date": "2022-01-01",
    "place": "Coimbra",
    "nominal": 1435,
    "real": 1683,
    "method": "2022",
    "novos": 1917,
    "existentes": 1374
  },
  {
    "quarter": "2022-Q2",
    "date": "2022-04-01",
    "place": "Portugal",
    "nominal": 1402,
    "real": 1613,
    "method": "2022",
    "novos": 1653,
    "existentes": 1354
  },
  {
    "quarter": "2022-Q2",
    "date": "2022-04-01",
    "place": "Lisboa",
    "nominal": 3704,
    "real": 4261,
    "method": "2022",
    "novos": 5197,
    "existentes": 3587
  },
  {
    "quarter": "2022-Q2",
    "date": "2022-04-01",
    "place": "Porto",
    "nominal": 2412,
    "real": 2775,
    "method": "2022",
    "novos": 2880,
    "existentes": 2157
  },
  {
    "quarter": "2022-Q2",
    "date": "2022-04-01",
    "place": "Coimbra",
    "nominal": 1497,
    "real": 1722,
    "method": "2022",
    "novos": 2039,
    "existentes": 1409
  },
  {
    "quarter": "2022-Q3",
    "date": "2022-07-01",
    "place": "Portugal",
    "nominal": 1446,
    "real": 1627,
    "method": "2022",
    "novos": 1694,
    "existentes": 1398
  },
  {
    "quarter": "2022-Q3",
    "date": "2022-07-01",
    "place": "Lisboa",
    "nominal": 3785,
    "real": 4260,
    "method": "2022",
    "novos": 5220,
    "existentes": 3655
  },
  {
    "quarter": "2022-Q3",
    "date": "2022-07-01",
    "place": "Porto",
    "nominal": 2467,
    "real": 2777,
    "method": "2022",
    "novos": 2937,
    "existentes": 2222
  },
  {
    "quarter": "2022-Q3",
    "date": "2022-07-01",
    "place": "Coimbra",
    "nominal": 1588,
    "real": 1787,
    "method": "2022",
    "novos": 2085,
    "existentes": 1468
  },
  {
    "quarter": "2022-Q4",
    "date": "2022-10-01",
    "place": "Portugal",
    "nominal": 1484,
    "real": 1631,
    "method": "2022",
    "novos": 1723,
    "existentes": 1436
  },
  {
    "quarter": "2022-Q4",
    "date": "2022-10-01",
    "place": "Lisboa",
    "nominal": 3872,
    "real": 4257,
    "method": "2022",
    "novos": 5239,
    "existentes": 3709
  },
  {
    "quarter": "2022-Q4",
    "date": "2022-10-01",
    "place": "Porto",
    "nominal": 2568,
    "real": 2823,
    "method": "2022",
    "novos": 2963,
    "existentes": 2282
  },
  {
    "quarter": "2022-Q4",
    "date": "2022-10-01",
    "place": "Coimbra",
    "nominal": 1664,
    "real": 1829,
    "method": "2022",
    "novos": 2096,
    "existentes": 1508
  },
  {
    "quarter": "2023-Q1",
    "date": "2023-01-01",
    "place": "Portugal",
    "nominal": 1509,
    "real": 1628,
    "method": "2022",
    "novos": 1740,
    "existentes": 1461
  },
  {
    "quarter": "2023-Q1",
    "date": "2023-01-01",
    "place": "Lisboa",
    "nominal": 3965,
    "real": 4277,
    "method": "2022",
    "novos": 5062,
    "existentes": 3788
  },
  {
    "quarter": "2023-Q1",
    "date": "2023-01-01",
    "place": "Porto",
    "nominal": 2609,
    "real": 2814,
    "method": "2022",
    "novos": 2942,
    "existentes": 2338
  },
  {
    "quarter": "2023-Q1",
    "date": "2023-01-01",
    "place": "Coimbra",
    "nominal": 1677,
    "real": 1809,
    "method": "2022",
    "novos": 2139,
    "existentes": 1524
  },
  {
    "quarter": "2023-Q2",
    "date": "2023-04-01",
    "place": "Portugal",
    "nominal": 1541,
    "real": 1645,
    "method": "2022",
    "novos": 1801,
    "existentes": 1485
  },
  {
    "quarter": "2023-Q2",
    "date": "2023-04-01",
    "place": "Lisboa",
    "nominal": 4080,
    "real": 4355,
    "method": "2022",
    "novos": 5091,
    "existentes": 3863
  },
  {
    "quarter": "2023-Q2",
    "date": "2023-04-01",
    "place": "Porto",
    "nominal": 2684,
    "real": 2865,
    "method": "2022",
    "novos": 2982,
    "existentes": 2429
  },
  {
    "quarter": "2023-Q2",
    "date": "2023-04-01",
    "place": "Coimbra",
    "nominal": 1699,
    "real": 1813,
    "method": "2022",
    "novos": 2263,
    "existentes": 1544
  },
  {
    "quarter": "2023-Q3",
    "date": "2023-07-01",
    "place": "Portugal",
    "nominal": 1579,
    "real": 1671,
    "method": "2022",
    "novos": 1896,
    "existentes": 1508
  },
  {
    "quarter": "2023-Q3",
    "date": "2023-07-01",
    "place": "Lisboa",
    "nominal": 4151,
    "real": 4393,
    "method": "2022",
    "novos": 5175,
    "existentes": 3933
  },
  {
    "quarter": "2023-Q3",
    "date": "2023-07-01",
    "place": "Porto",
    "nominal": 2798,
    "real": 2961,
    "method": "2022",
    "novos": 3163,
    "existentes": 2484
  },
  {
    "quarter": "2023-Q3",
    "date": "2023-07-01",
    "place": "Coimbra",
    "nominal": 1733,
    "real": 1834,
    "method": "2022",
    "novos": 2325,
    "existentes": 1587
  },
  {
    "quarter": "2023-Q4",
    "date": "2023-10-01",
    "place": "Portugal",
    "nominal": 1611,
    "real": 1698,
    "method": "2022",
    "novos": 1939,
    "existentes": 1536
  },
  {
    "quarter": "2023-Q4",
    "date": "2023-10-01",
    "place": "Lisboa",
    "nominal": 4167,
    "real": 4392,
    "method": "2022",
    "novos": 5172,
    "existentes": 3950
  },
  {
    "quarter": "2023-Q4",
    "date": "2023-10-01",
    "place": "Porto",
    "nominal": 2866,
    "real": 3020,
    "method": "2022",
    "novos": 3267,
    "existentes": 2548
  },
  {
    "quarter": "2023-Q4",
    "date": "2023-10-01",
    "place": "Coimbra",
    "nominal": 1734,
    "real": 1827,
    "method": "2022",
    "novos": 2379,
    "existentes": 1612
  },
  {
    "quarter": "2024-Q1",
    "date": "2024-01-01",
    "place": "Portugal",
    "nominal": 1633,
    "real": 1712,
    "method": "2022",
    "novos": 1985,
    "existentes": 1552
  },
  {
    "quarter": "2024-Q1",
    "date": "2024-01-01",
    "place": "Lisboa",
    "nominal": 4188,
    "real": 4390,
    "method": "2022",
    "novos": 5219,
    "existentes": 3981
  },
  {
    "quarter": "2024-Q1",
    "date": "2024-01-01",
    "place": "Porto",
    "nominal": 2941,
    "real": 3083,
    "method": "2022",
    "novos": 3333,
    "existentes": 2608
  },
  {
    "quarter": "2024-Q1",
    "date": "2024-01-01",
    "place": "Coimbra",
    "nominal": 1786,
    "real": 1872,
    "method": "2022",
    "novos": 2453,
    "existentes": 1631
  },
  {
    "quarter": "2024-Q2",
    "date": "2024-04-01",
    "place": "Portugal",
    "nominal": 1661,
    "real": 1729,
    "method": "2022",
    "novos": 2013,
    "existentes": 1577
  },
  {
    "quarter": "2024-Q2",
    "date": "2024-04-01",
    "place": "Lisboa",
    "nominal": 4203,
    "real": 4376,
    "method": "2022",
    "novos": 5405,
    "existentes": 4004
  },
  {
    "quarter": "2024-Q2",
    "date": "2024-04-01",
    "place": "Porto",
    "nominal": 2992,
    "real": 3115,
    "method": "2022",
    "novos": 3405,
    "existentes": 2604
  },
  {
    "quarter": "2024-Q2",
    "date": "2024-04-01",
    "place": "Coimbra",
    "nominal": 1748,
    "real": 1820,
    "method": "2022",
    "novos": 2429,
    "existentes": 1651
  },
  {
    "quarter": "2024-Q3",
    "date": "2024-07-01",
    "place": "Portugal",
    "nominal": 1709,
    "real": 1770,
    "method": "2022",
    "novos": 2067,
    "existentes": 1625
  },
  {
    "quarter": "2024-Q3",
    "date": "2024-07-01",
    "place": "Lisboa",
    "nominal": 4252,
    "real": 4404,
    "method": "2022",
    "novos": 5168,
    "existentes": 4081
  },
  {
    "quarter": "2024-Q3",
    "date": "2024-07-01",
    "place": "Porto",
    "nominal": 2940,
    "real": 3045,
    "method": "2022",
    "novos": 3284,
    "existentes": 2671
  },
  {
    "quarter": "2024-Q3",
    "date": "2024-07-01",
    "place": "Coimbra",
    "nominal": 1729,
    "real": 1791,
    "method": "2022",
    "novos": 2277,
    "existentes": 1663
  },
  {
    "quarter": "2024-Q4",
    "date": "2024-10-01",
    "place": "Portugal",
    "nominal": 1777,
    "real": 1829,
    "method": "2022",
    "novos": 2147,
    "existentes": 1689
  },
  {
    "quarter": "2024-Q4",
    "date": "2024-10-01",
    "place": "Lisboa",
    "nominal": 4340,
    "real": 4466,
    "method": "2022",
    "novos": 5035,
    "existentes": 4207
  },
  {
    "quarter": "2024-Q4",
    "date": "2024-10-01",
    "place": "Porto",
    "nominal": 2984,
    "real": 3071,
    "method": "2022",
    "novos": 3250,
    "existentes": 2757
  },
  {
    "quarter": "2024-Q4",
    "date": "2024-10-01",
    "place": "Coimbra",
    "nominal": 1791,
    "real": 1843,
    "method": "2022",
    "novos": 2305,
    "existentes": 1719
  },
  {
    "quarter": "2025-Q1",
    "date": "2025-01-01",
    "place": "Portugal",
    "nominal": 1845,
    "real": 1888,
    "method": "2022",
    "novos": 2202,
    "existentes": 1762
  },
  {
    "quarter": "2025-Q1",
    "date": "2025-01-01",
    "place": "Lisboa",
    "nominal": 4412,
    "real": 4515,
    "method": "2022",
    "novos": 5044,
    "existentes": 4286
  },
  {
    "quarter": "2025-Q1",
    "date": "2025-01-01",
    "place": "Porto",
    "nominal": 3007,
    "real": 3077,
    "method": "2022",
    "novos": 3283,
    "existentes": 2827
  },
  {
    "quarter": "2025-Q1",
    "date": "2025-01-01",
    "place": "Coimbra",
    "nominal": 1813,
    "real": 1855,
    "method": "2022",
    "novos": 2237,
    "existentes": 1750
  },
  {
    "quarter": "2025-Q2",
    "date": "2025-04-01",
    "place": "Portugal",
    "nominal": 1923,
    "real": 1957,
    "method": "2022",
    "novos": 2268,
    "existentes": 1841
  },
  {
    "quarter": "2025-Q2",
    "date": "2025-04-01",
    "place": "Lisboa",
    "nominal": 4525,
    "real": 4605,
    "method": "2022",
    "novos": 5105,
    "existentes": 4418
  },
  {
    "quarter": "2025-Q2",
    "date": "2025-04-01",
    "place": "Porto",
    "nominal": 3060,
    "real": 3114,
    "method": "2022",
    "novos": 3345,
    "existentes": 2911
  },
  {
    "quarter": "2025-Q2",
    "date": "2025-04-01",
    "place": "Coimbra",
    "nominal": 1895,
    "real": 1928,
    "method": "2022",
    "novos": 2387,
    "existentes": 1804
  },
  {
    "quarter": "2025-Q3",
    "date": "2025-07-01",
    "place": "Portugal",
    "nominal": 1991,
    "real": 2013,
    "method": "2022",
    "novos": 2294,
    "existentes": 1921
  },
  {
    "quarter": "2025-Q3",
    "date": "2025-07-01",
    "place": "Lisboa",
    "nominal": 4691,
    "real": 4743,
    "method": "2022",
    "novos": 5467,
    "existentes": 4568
  },
  {
    "quarter": "2025-Q3",
    "date": "2025-07-01",
    "place": "Porto",
    "nominal": 3186,
    "real": 3221,
    "method": "2022",
    "novos": 3626,
    "existentes": 3047
  },
  {
    "quarter": "2025-Q3",
    "date": "2025-07-01",
    "place": "Coimbra",
    "nominal": 2011,
    "real": 2033,
    "method": "2022",
    "novos": 2714,
    "existentes": 1877
  },
  {
    "quarter": "2025-Q4",
    "date": "2025-10-01",
    "place": "Portugal",
    "nominal": 2076,
    "real": 2087,
    "method": "2022",
    "novos": 2328,
    "existentes": 2013
  },
  {
    "quarter": "2025-Q4",
    "date": "2025-10-01",
    "place": "Lisboa",
    "nominal": 4875,
    "real": 4902,
    "method": "2022",
    "novos": 5890,
    "existentes": 4725
  },
  {
    "quarter": "2025-Q4",
    "date": "2025-10-01",
    "place": "Porto",
    "nominal": 3347,
    "real": 3366,
    "method": "2022",
    "novos": 3796,
    "existentes": 3120
  },
  {
    "quarter": "2025-Q4",
    "date": "2025-10-01",
    "place": "Coimbra",
    "nominal": 2095,
    "real": 2107,
    "method": "2022",
    "novos": 2914,
    "existentes": 1950
  },
  {
    "quarter": "2026-Q1",
    "date": "2026-01-01",
    "place": "Portugal",
    "nominal": 2168,
    "real": 2168,
    "method": "2022",
    "novos": 2402,
    "existentes": 2108
  },
  {
    "quarter": "2026-Q1",
    "date": "2026-01-01",
    "place": "Lisboa",
    "nominal": 5082,
    "real": 5082,
    "method": "2022",
    "novos": 6226,
    "existentes": 4896
  },
  {
    "quarter": "2026-Q1",
    "date": "2026-01-01",
    "place": "Porto",
    "nominal": 3510,
    "real": 3510,
    "method": "2022",
    "novos": 3904,
    "existentes": 3292
  },
  {
    "quarter": "2026-Q1",
    "date": "2026-01-01",
    "place": "Coimbra",
    "nominal": 2210,
    "real": 2210,
    "method": "2022",
    "novos": 3108,
    "existentes": 2046
  }
]

/** INE, transações de alojamentos familiares em Portugal, por ano. 2026 inclui só dois trimestres. */
export const transactionsByYear: readonly TransactionsYearDatum[] = [
  {
    "year": 2009,
    "quarters": 4,
    "total": 100092,
    "novos": 41191,
    "existentes": 58900,
    "valueMillions": 12277,
    "averageValue": 122659,
    "foreignShare": null,
    "foreignValueShare": null
  },
  {
    "year": 2010,
    "quarters": 4,
    "total": 106987,
    "novos": 42617,
    "existentes": 64370,
    "valueMillions": 13360,
    "averageValue": 124879,
    "foreignShare": null,
    "foreignValueShare": null
  },
  {
    "year": 2011,
    "quarters": 4,
    "total": 76928,
    "novos": 26862,
    "existentes": 50065,
    "valueMillions": 8935,
    "averageValue": 116149,
    "foreignShare": null,
    "foreignValueShare": null
  },
  {
    "year": 2012,
    "quarters": 4,
    "total": 62585,
    "novos": 19375,
    "existentes": 43211,
    "valueMillions": 6620,
    "averageValue": 105784,
    "foreignShare": null,
    "foreignValueShare": null
  },
  {
    "year": 2013,
    "quarters": 4,
    "total": 66058,
    "novos": 19521,
    "existentes": 46537,
    "valueMillions": 7193,
    "averageValue": 108884,
    "foreignShare": null,
    "foreignValueShare": null
  },
  {
    "year": 2014,
    "quarters": 4,
    "total": 69839,
    "novos": 18338,
    "existentes": 51501,
    "valueMillions": 8299,
    "averageValue": 118825,
    "foreignShare": null,
    "foreignValueShare": null
  },
  {
    "year": 2015,
    "quarters": 4,
    "total": 90509,
    "novos": 19997,
    "existentes": 70512,
    "valueMillions": 10942,
    "averageValue": 120895,
    "foreignShare": null,
    "foreignValueShare": null
  },
  {
    "year": 2016,
    "quarters": 4,
    "total": 107490,
    "novos": 20186,
    "existentes": 87304,
    "valueMillions": 12994,
    "averageValue": 120883,
    "foreignShare": null,
    "foreignValueShare": null
  },
  {
    "year": 2017,
    "quarters": 4,
    "total": 129834,
    "novos": 22346,
    "existentes": 107485,
    "valueMillions": 16979,
    "averageValue": 130776,
    "foreignShare": null,
    "foreignValueShare": null
  },
  {
    "year": 2018,
    "quarters": 4,
    "total": 151209,
    "novos": 24908,
    "existentes": 126300,
    "valueMillions": 21108,
    "averageValue": 139592,
    "foreignShare": null,
    "foreignValueShare": null
  },
  {
    "year": 2019,
    "quarters": 4,
    "total": 154865,
    "novos": 24244,
    "existentes": 130621,
    "valueMillions": 22612,
    "averageValue": 146012,
    "foreignShare": 0.0569,
    "foreignValueShare": 0.1038
  },
  {
    "year": 2020,
    "quarters": 4,
    "total": 137513,
    "novos": 24444,
    "existentes": 113069,
    "valueMillions": 21437,
    "averageValue": 155891,
    "foreignShare": 0.0528,
    "foreignValueShare": 0.0984
  },
  {
    "year": 2021,
    "quarters": 4,
    "total": 165682,
    "novos": 27594,
    "existentes": 138088,
    "valueMillions": 28099,
    "averageValue": 169599,
    "foreignShare": 0.0539,
    "foreignValueShare": 0.1027
  },
  {
    "year": 2022,
    "quarters": 4,
    "total": 167900,
    "novos": 29938,
    "existentes": 137962,
    "valueMillions": 31783,
    "averageValue": 189298,
    "foreignShare": 0.0639,
    "foreignValueShare": 0.1138
  },
  {
    "year": 2023,
    "quarters": 4,
    "total": 136499,
    "novos": 28119,
    "existentes": 108380,
    "valueMillions": 28009,
    "averageValue": 205193,
    "foreignShare": 0.0761,
    "foreignValueShare": 0.1273
  },
  {
    "year": 2024,
    "quarters": 4,
    "total": 156325,
    "novos": 31880,
    "existentes": 124445,
    "valueMillions": 33833,
    "averageValue": 216428,
    "foreignShare": 0.0625,
    "foreignValueShare": 0.1024
  },
  {
    "year": 2025,
    "quarters": 4,
    "total": 169812,
    "novos": 33567,
    "existentes": 136245,
    "valueMillions": 41162,
    "averageValue": 242399,
    "foreignShare": 0.0499,
    "foreignValueShare": 0.0823
  },
  {
    "year": 2026,
    "quarters": 2,
    "total": 77887,
    "novos": 15224,
    "existentes": 62663,
    "valueMillions": 20618,
    "averageValue": 264713,
    "foreignShare": 0.047,
    "foreignValueShare": 0.0772
  }
]
