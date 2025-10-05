/**
 * Simplified hooks for test setup and teardown
 * Remove Complex Fixtures - Use Inline Data
 */

import { Before, After } from '@cucumber/cucumber';
import MockAdapter from 'axios-mock-adapter';
import axios from 'axios';

const mock = new MockAdapter(axios);

Before(function() {
    mock.reset();
});

After(function() {
    // Simple cleanup
    this.response = null;
    this.error = null;
});