// The catalog and the cart list their products with the same ids, repeated for every product.
// A product is found by its name; its position then gives access to its other elements
// (exception in qa-rules.md §4). Elements outside the visible area are missing from the lists,
// so the positions only line up with the list scrolled to the top.
export function productNames() {
  return $$('id=com.saucelabs.mydemoapp.android:id/titleTV');
}

export async function listedNames(): Promise<string[]> {
  return productNames().map((name) => name.getText());
}

export async function positionOf(name: string, timeoutMsg: string) {
  // Keeps the position found by the wait: reading the list again could miss the name, and $$()[-1] is the last element
  let position = -1;
  await browser.waitUntil(
    async () => {
      position = (await listedNames()).indexOf(name);
      return position >= 0;
    },
    { timeoutMsg },
  );
  return position;
}
