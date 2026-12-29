"""核对 GSE2748、GSM7585151 的公开处理文件。Python 3，标准库。"""
import csv
import gzip
import hashlib
import io
import json
from pathlib import Path
from urllib.request import urlopen
from collections import Counter

r = json.loads(Path(__file__).with_name('data-receipts.json').read_text(encoding='utf-8'))
def load(item):
    with urlopen(item['url'], timeout=120) as f:
        data = f.read()
    if len(data) != item['compressed_bytes'] or hashlib.sha256(data).hexdigest() != item['sha256']:
        raise ValueError('源文件与 2026-12-29 快照不同；请重新审核，而非复用旧数字。')
    return io.TextIOWrapper(gzip.GzipFile(fileobj=io.BytesIO(data)), encoding='utf-8', newline='')
# 表达矩阵的前序元数据包含空行，先找起始标记。
with load(r['GSE2748']) as f:
    tab = csv.reader(f, delimiter='\t')
    for row in tab:
        if row and row[0] == '!series_matrix_table_begin':
            break
    header = next(tab)
    assert header[0] == 'ID_REF' and len(set(header[1:])) == len(header)-1 == 34
    rows = 0
    for row in tab:
        if row and row[0] == '!series_matrix_table_end':
            break
        assert len(row) == len(header)
        rows += 1
    assert rows == 54675
    print('GSE2748: 54,675 probe rows; 34 GSMs')
s = r['GSM7585151']
with load(s['positions']) as f:
    poslist = list(csv.reader(f, delimiter='\t'))
    pos = {i[0]: i[-1] for i in poslist}
    assert len(poslist) == len(pos) == 2500
    assert Counter(pos.values()) == {'1': 2246, '0': 254}
with load(s['count']) as f:
    tab = csv.reader(f)
    header = next(tab)
    barcodes = header[1:]
    assert header[0] == 'Gene' and len(set(barcodes)) == len(barcodes) == 2499
    rows = 0
    for row in tab:
        assert len(row) == len(header)
        rows += 1
    assert rows == 53137
assert len(set(barcodes) & pos.keys()) == len(barcodes)
assert Counter(pos[b] for b in barcodes) == {'1': 2246, '0': 253}
print('GSM7585151: 53,137 feature rows; 2,499 matrix barcodes fully match the positions; 2,246 flagged in tissue')
