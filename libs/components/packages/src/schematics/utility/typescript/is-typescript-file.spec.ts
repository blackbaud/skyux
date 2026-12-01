import { isTypescriptFile } from './is-typescript-file';

describe('is-typescript-file', () => {
  it.each([
    ['app.component.ts', true],
    ['app.component.spec.ts', true],
    ['types.d.ts', false],
    ['app.component.html', false],
    ['script.js', false],
  ])('should return the right result for %s', (filePath, expected) => {
    expect(isTypescriptFile(filePath)).toBe(expected);
  });
});
