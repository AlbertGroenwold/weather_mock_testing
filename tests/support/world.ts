/**
 * Simplified World context for Cucumber tests
 * SIMPLIFIED - Remove over-engineered context management
 */

import { setWorldConstructor, World } from '@cucumber/cucumber';

export class TestWorld extends World {
    response: any;
    error: any;
    
    constructor(options: any) {
        super(options);
    }
}

setWorldConstructor(TestWorld);