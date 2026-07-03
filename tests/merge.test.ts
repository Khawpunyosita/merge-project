import { merge } from '../src/merge';

describe('merge', () => {
  it('merges three basic collections into ascending order', () => {
    const collection_1 = [1, 4, 8];      // ascending
    const collection_2 = [9, 6, 2];      // descending
    const collection_3 = [0, 5, 7];      // ascending

    const result = merge(collection_1, collection_2, collection_3);

    expect(result).toEqual([0, 1, 2, 4, 5, 6, 7, 8, 9]);
  });

  it('handles empty collections', () => {
    expect(merge([], [], [])).toEqual([]);
  });

  it('handles one collection being empty', () => {
    const collection_1: number[] = [];
    const collection_2 = [10, 5, 1];
    const collection_3 = [2, 6];

    expect(merge(collection_1, collection_2, collection_3)).toEqual([1, 2, 5, 6, 10]);
  });

  it('handles two collections being empty', () => {
    const collection_1 = [3, 7, 9];
    const collection_2: number[] = [];
    const collection_3: number[] = [];

    expect(merge(collection_1, collection_2, collection_3)).toEqual([3, 7, 9]);
  });

  it('handles duplicate values across collections', () => {
    const collection_1 = [1, 3, 3];
    const collection_2 = [5, 3, 1];
    const collection_3 = [2, 3];

    expect(merge(collection_1, collection_2, collection_3)).toEqual([1, 1, 2, 3, 3, 3, 3, 5]);
  });

  it('handles negative numbers', () => {
    const collection_1 = [-5, 0, 4];
    const collection_2 = [3, -1, -8];
    const collection_3 = [-2, 6];

    expect(merge(collection_1, collection_2, collection_3)).toEqual([-8, -5, -2, -1, 0, 3, 4, 6]);
  });

  it('handles single-element collections', () => {
    expect(merge([5], [3], [1])).toEqual([1, 3, 5]);
  });

  it('handles a larger, evenly distributed case', () => {
    const collection_1 = [2, 5, 9, 14, 20];
    const collection_2 = [19, 15, 10, 6, 1];
    const collection_3 = [0, 3, 8, 13, 18];

    const result = merge(collection_1, collection_2, collection_3);
    const expected = [...collection_1, ...collection_2, ...collection_3].sort((a, b) => a - b);

    expect(result).toEqual(expected);
  });
});
