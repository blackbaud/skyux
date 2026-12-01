import { isTypescriptSourceFile } from './is-typescript-source-file';

describe('is-typescript-source-file', () => {
  it.each([
    ['app.component.ts', true],
    ['app.component.spec.ts', true],
    ['types.d.ts', false],
    ['app.component.html', false],
    ['script.js', false],
  ])('should return the right result for %s', (filePath, expected) => {
    expect(isTypescriptSourceFile(filePath)).toBe(expected);
  });
});
