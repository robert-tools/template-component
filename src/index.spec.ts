/**
 * 🧪 testing module
 * @version 1.0.0
 * @date 2026-11-30
 * @license MIT
 * @author Robert Willemelis <github.com/willi84>
 */
import { sample } from './index';

describe('@robert.tools/template-component', () => {
    it('should return a template-component string', () => {
        expect(sample('hello')).toBe('sample: hello');
    });

    it('should return a template-component string with empty input', () => {
        expect(sample('')).toBe('sample: ');
    });
});
