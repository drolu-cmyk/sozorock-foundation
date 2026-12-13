PYTHON ?= python3
CXXFLAGS = -std=c++17 -O3 -Wall
LDLIBS = -l:libcairo.so.2 -l:libfreetype.so.6 -l:libwebp.so.7
cinema: cinema.cpp
prepare:
	$(PYTHON) prep.py
	blender -b -t 2 -P bridge.py
	node mesh.cjs
	node composition.cjs
proof: cinema
	for name in F1 F2 F3 F4 F5 F6 F7a F7b; do ./cinema $$name landscape proof || exit 1; done
	./cinema F1 portrait proof
.PHONY: prepare proof
