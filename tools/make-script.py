# models.json -> sounds/대본.md (녹음 대본 참고용 사본) 다시 만들기:  python3 tools/make-script.py
import json, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
d = json.loads((root / 'models.json').read_text())
cars = d['cars']
out = [f"# 목소리 녹음 대본 ({len(cars)}개)", "",
 "- 한 차에 한 줄씩. 녹음한 파일은 아래 **파일 경로** 이름으로 저장해서 이 폴더(`sounds/`)에 넣으면 됩니다.",
 "- 확장자는 `webm`, `m4a`, `mp3` 중 아무거나 (앱은 그 순서로 찾음). 폰 녹음 앱에서 m4a로 저장했으면 이름만 맞춰 주세요.",
 "- 가장 쉬운 방법: 앱 주소 뒤에 `record.html`을 붙여 열면 이 대본이 그대로 뜨고, 녹음 후 바로 이 이름으로 내려받아집니다.",
 "- 대사를 바꾸고 싶으면 `models.json`의 `lines.intro`를 고치세요 (이 파일은 참고용 사본, `python3 tools/make-script.py`로 다시 만듦)."]
for g in d['groups']:
    out += ["", f"## {g['title']}"]
    for c in cars:
        if c.get('group', '') != g['id']: continue
        out += ["", f"### {c['emoji']} {c['name']}", f"- 파일: `sounds/{c['id']}-intro.webm` (또는 .m4a / .mp3)", f"- 대본: {c['lines']['intro']}"]
(root / 'sounds' / '대본.md').write_text('\n'.join(out) + '\n')
