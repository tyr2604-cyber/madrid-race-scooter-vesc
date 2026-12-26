"""Fail if any LispBM file has unbalanced parentheses (comments and strings ignored)."""
import sys


def balanced(src: str) -> tuple[bool, int]:
    depth, in_str, line = 0, False, 1
    i = 0
    while i < len(src):
        ch = src[i]
        if ch == "\n":
            line += 1
        if in_str:
            if ch == "\\":
                i += 1
            elif ch == '"':
                in_str = False
        elif ch == ";":
            while i < len(src) and src[i] != "\n":
                i += 1
            line += 1
        elif ch == '"':
            in_str = True
        elif ch == "(":
            depth += 1
        elif ch == ")":
            depth -= 1
            if depth < 0:
                return False, line
        i += 1
    return depth == 0, line


ok = True
for path in sys.argv[1:]:
    good, line = balanced(open(path, encoding="utf-8").read())
    print(f"{'OK  ' if good else 'FAIL'} {path}" + ("" if good else f" (near line {line})"))
    ok &= good
sys.exit(0 if ok else 1)
