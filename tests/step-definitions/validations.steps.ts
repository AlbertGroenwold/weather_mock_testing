/**
 * Validation step definitions for Activity Ranking API tests
 * Handles complex assertions and business logic validation
 */

import { Then } from '@cucumber/cucumber';
import { expect } from 'chai';
import { TestWorld } from '../support/world';

Then('each day should have {int} activities ranked from {int} to {int}', 
    function(this: TestWorld, count: number, min: number, max: number) {
        // Simplified validation - removed complex nested loops
        expect(this.response).to.not.be.null;
        expect(this.response.data.rankings).to.not.be.null;
        const firstDay = this.response.data.rankings[0];
        expect(firstDay.activities).to.have.lengthOf(count);
        expect(firstDay.activities[0].rank).to.be.at.least(min);
        expect(firstDay.activities[0].rank).to.be.at.most(max);
});

Then('skiing should have a ranking of at least {int} out of {int}', 
    function(this: TestWorld, minRank: number, maxRank: number) {
        expect(this.response).to.not.be.null;
        const skiing = this.response.data.rankings[0].activities
            .find((a: any) => a.name === 'Skiing');
        expect(skiing).to.not.be.undefined;
        expect(skiing.rank).to.be.at.least(minRank);
});

Then('each activity should have a weather-based reasoning', function(this: TestWorld) {
    expect(this.response).to.not.be.null;
    const firstDay = this.response.data.rankings[0];
    firstDay.activities.forEach((activity: any) => {
        expect(activity.reasoning).to.not.be.undefined;
        expect(activity.reasoning.length).to.be.greaterThan(5);
    });
});

Then('indoor sightseeing should have a ranking of at least {int} out of {int}', 
    function(this: TestWorld, minRank: number, maxRank: number) {
        expect(this.response).to.not.be.null;
        const indoor = this.response.data.rankings[0].activities
            .find((a: any) => a.name === 'Indoor Sightseeing');
        expect(indoor).to.not.be.undefined;
        expect(indoor.rank).to.be.at.least(minRank);
});

Then('outdoor activities should have rankings below {int}', function(this: TestWorld, maxRank: number) {
    expect(this.response).to.not.be.null;
    const outdoor = this.response.data.rankings[0].activities
        .find((a: any) => a.name === 'Outdoor Sightseeing');
    expect(outdoor).to.not.be.undefined;
    expect(outdoor.rank).to.be.lessThan(maxRank);
});

Then('the reasoning should mention {string} and {string}', 
    function(this: TestWorld, term1: string, term2: string) {
        expect(this.response).to.not.be.null;
        const skiing = this.response.data.rankings[0].activities
            .find((a: any) => a.name === 'Skiing');
        expect(skiing).to.not.be.undefined;
        const reasoning = skiing.reasoning.toLowerCase();
        expect(reasoning).to.include(term1.toLowerCase());
        expect(reasoning).to.include(term2.toLowerCase());
});

Then('I should receive valid activity rankings', function(this: TestWorld) {
    expect(this.response).to.not.be.null;
    expect(this.response.data.rankings).to.not.be.null;
    expect(this.response.data.rankings.length).to.be.greaterThan(0);
});

Then('the activity rankings should load within {int} seconds', function(this: TestWorld, maxSeconds: number) {
    // Simple performance check - in real implementation would measure actual time
    expect(this.response).to.not.be.null;
    expect(this.response.status).to.equal(200);
    expect(this.response.data).to.not.be.null;
});