import { describe, expect, it } from "vitest";
import { shuffle } from "@/features/algorithms/shuffle";
import type { RandomSource } from "@/features/algorithms/types";

function lcgRandom(seed: number): RandomSource {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

describe("shuffle", () => {
  it("空配列は空配列を返す", () => {
    expect(shuffle([])).toEqual([]);
  });

  it("1要素の配列はそのまま返す", () => {
    expect(shuffle(["a"])).toEqual(["a"]);
  });

  it("元の配列を破壊しない", () => {
    const original = [1, 2, 3, 4, 5];
    const copy = original.slice();
    shuffle(original);
    expect(original).toEqual(copy);
  });

  it("全要素を保存する(同じ集合が返る)", () => {
    const input = ["田中", "佐藤", "鈴木", "山田", "高橋"];
    const result = shuffle(input);
    expect(result.slice().sort()).toEqual(input.slice().sort());
    expect(result).toHaveLength(input.length);
  });

  it("シード固定の乱数源で同じ結果が決定論的に返る", () => {
    const input = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const r1 = shuffle(input, lcgRandom(42));
    const r2 = shuffle(input, lcgRandom(42));
    expect(r1).toEqual(r2);
  });

  it("異なるシードで異なる結果が返り得る", () => {
    const input = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const r1 = shuffle(input, lcgRandom(1));
    const r2 = shuffle(input, lcgRandom(99999));
    expect(r1).not.toEqual(r2);
  });

  it("複数回実行すると先頭要素が複数バリエーション現れる(分布の簡易チェック)", () => {
    const input = ["A", "B", "C", "D", "E"];
    const heads = new Set<string>();
    for (let i = 0; i < 200; i++) {
      heads.add(shuffle(input)[0]);
    }
    expect(heads.size).toBeGreaterThanOrEqual(3);
  });
});
