# Converts Docs/RECITAL_2026 terkini.docx -> admin/data/recital2026.json (private; gitignored)
import docx, json, re
d = docx.Document('Docs/RECITAL_2026 terkini.docx')
INS = ('PIANO', 'VIOLIN', 'VOCAL', 'UKULELE')
perf = []
for r in d.tables[0].rows[1:]:
    c = [x.text.strip() for x in r.cells]
    if not c[1]: continue
    ins = next((x for x in c[3:4] + c[2:3] if x.split()[:1] and x.split()[0] in INS), '')
    if not ins:  # misaligned row: find instrument anywhere
        ins = next((x for x in c if x.split()[:1] and x.split()[0] in INS), '')
    rest = [x for x in c[4:] if x != '']
    try: guests = int(c[-1])
    except ValueError: guests = None
    song = c[4]
    comp = ' '.join(c[5].split()) if len(c) > 5 else ''
    if guests is None:  # row with blank guests
        pass
    perf.append(dict(name=' '.join(c[1].split()), level=' '.join(c[2].split()), instrument=ins,
                     song=' '.join(song.split()), composer=comp, guests=guests if guests is not None else 0))
guests = []
for r in d.tables[1].rows[1:]:
    c = []
    for x in r.cells:
        t = x.text.strip()
        if t not in c: c.append(t)
    if len(c) >= 4 and c[1]:
        guests.append(dict(name=c[1], paid=c[2] if c[2] != 'INVITED GUEST' else 'INVITED GUEST', note='Invited guest' if 'INVITED' in c[2] else '', count=c[-1], paidAmount=c[-2] if c[2] == 'INVITED GUEST' else c[2]))
data = dict(
    title='Symphony Music Centre Tamparuli – Music Recital 2026',
    date='14 December 2026 (Monday)', time='9:00 a.m.', venue='Dewan Tun Hamdan, Tamparuli',
    performers=perf, otherGuests=guests,
    teachers=['Amilia', 'Dedriana', 'Abby', 'Angela', 'Jessie', 'Bibie Gloria', 'Cherryl Ann'],
    vipEntourage=3,
    crew=['Raizal Dunggi', 'Rowell Dunggi', 'Junior Celetinus + 2 (3)', 'Rena Samie', 'James Gabil', 'Rela (2)', 'Daily Express (1)'],
    crewTotal=10,
    documentTotals=dict(guestsAndStudents='241 + 125 = 366', grandTotal=386),
)
json.dump(data, open('admin/data/recital2026.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
from collections import Counter
print(len(perf), Counter(p['instrument'] for p in perf), sum(p['guests'] for p in perf), [p['name'] for p in perf if not p['instrument']], len(guests))
