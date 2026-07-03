/**
 * Merges three integer collections into a single ascending-sorted array,
 * without using any built-in sort function.
 *
 * Preconditions:
 *  - collection_1: sorted ascending (min -> max)
 *  - collection_2: sorted descending (max -> min)
 *  - collection_3: sorted ascending (min -> max)
 *
 * Approach: k-way merge using three pointers.
 *  - i walks collection_1 forward (its smallest unconsumed value is at i)
 *  - j walks collection_2 backward from the end (its smallest unconsumed
 *    value is at the tail, since it's sorted descending)
 *  - k walks collection_3 forward
 * At each step we compare the three current candidate values directly
 * (no sort call) and emit the smallest one, advancing that pointer.
 *
 * Time complexity: O(n) where n = total number of elements across all
 * three collections, since each pointer only moves forward through its
 * own collection and every element is visited exactly once.
 * Space complexity: O(n) for the output array.
 */
export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[]
): number[] {
  const result: number[] = [];

  let i = 0; // pointer into collection_1 (ascending, read forward)
  let j = collection_2.length - 1; // pointer into collection_2 (descending, read backward)
  let k = 0; // pointer into collection_3 (ascending, read forward)

  while (i < collection_1.length || j >= 0 || k < collection_3.length) {
    let bestValue: number | undefined = undefined;
    let bestSource: 1 | 2 | 3 | undefined = undefined;

    if (i < collection_1.length) {
      bestValue = collection_1[i];
      bestSource = 1;
    }

    if (j >= 0 && (bestValue === undefined || collection_2[j] < bestValue)) {
      bestValue = collection_2[j];
      bestSource = 2;
    }

    if (k < collection_3.length && (bestValue === undefined || collection_3[k] < bestValue)) {
      bestValue = collection_3[k];
      bestSource = 3;
    }

    result.push(bestValue as number);

    if (bestSource === 1) i++;
    else if (bestSource === 2) j--;
    else k++;
  }

  return result;
}
