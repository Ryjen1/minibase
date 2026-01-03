import {
    time,
    loadFixture,
} from "@nomicfoundation/hardhat-toolbox/network-helpers";
import { anyValue } from "@nomicfoundation/hardhat-chai-matchers/withArgs";
import { expect } from "chai";
import { ethers } from "hardhat";

describe("ChromaticClash", function () {
    // We define a fixture to reuse the same setup in every test.
    // We use loadFixture to run this setup once, snapshot that state,
    // and reset Hardhat Network to that snapshot in every test.
    async function deployChromaticClashFixture() {
        // Contracts are deployed using the first signer/account by default
        const [owner, otherAccount] = await ethers.getSigners();

        const ChromaticClash = await ethers.getContractFactory("ChromaticClash");
        const chromaticClash = await ChromaticClash.deploy();

        return { chromaticClash, owner, otherAccount };
    }

    describe("Deployment", function () {
        it("Should start with an empty leaderboard", async function () {
            const { chromaticClash } = await loadFixture(deployChromaticClashFixture);

            expect((await chromaticClash.getLeaderboard()).length).to.equal(0);
        });
    });

    describe("Scores", function () {
        it("Should save high score", async function () {
            const { chromaticClash, owner } = await loadFixture(deployChromaticClashFixture);

            await chromaticClash.submitScore(100);
            expect(await chromaticClash.highScores(owner.address)).to.equal(100);

            await chromaticClash.submitScore(50);
            expect(await chromaticClash.highScores(owner.address)).to.equal(100); // Should stay 100

            await chromaticClash.submitScore(200);
            expect(await chromaticClash.highScores(owner.address)).to.equal(200);
        });

        it("Should update leaderboard correctly", async function () {
            const { chromaticClash, owner, otherAccount } = await loadFixture(deployChromaticClashFixture);

            await chromaticClash.submitScore(100);
            await chromaticClash.connect(otherAccount).submitScore(200);

            const leaderboard = await chromaticClash.getLeaderboard();
            expect(leaderboard.length).to.equal(2);
            expect(leaderboard[0].score).to.equal(200); // Sorted desc
            expect(leaderboard[1].score).to.equal(100);
        });
    });
});
