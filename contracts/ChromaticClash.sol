// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title ChromaticClash
 * @dev Stores high scores and leaderboard for the Chromatic Clash game.
 */
contract ChromaticClash {
    struct PlayerScore {
        address player;
        uint256 score;
        uint256 timestamp;
    }

    // Mapping of user address to their all-time high score
    mapping(address => uint256) public highScores;
    
    // Top 10 leaderboard
    PlayerScore[] public leaderboard;
    
    // Events
    event ScoreSubmitted(address indexed player, uint256 score);
    event NewHighScore(address indexed player, uint256 score);
    event LeaderboardUpdated(address indexed player, uint256 score, uint256 rank);

    /**
     * @dev Submit a new score. Updates high score and leaderboard if eligible.
     * @param score The score achieved in the game.
     */
    function submitScore(uint256 score) external {
        emit ScoreSubmitted(msg.sender, score);

        // Update High Score
        if (score > highScores[msg.sender]) {
            highScores[msg.sender] = score;
            emit NewHighScore(msg.sender, score);
        }

        _updateLeaderboard(msg.sender, score);
    }

    /**
     * @dev Internal function to update the top 10 leaderboard.
     */
    function _updateLeaderboard(address player, uint256 score) internal {
        // If leaderboard is not full, add the score
        if (leaderboard.length < 10) {
            leaderboard.push(PlayerScore(player, score, block.timestamp));
            _sortLeaderboard();
            emit LeaderboardUpdated(player, score, _getRank(player, score));
            return;
        }

        // If score is higher than the lowest score on leaderboard
        if (score > leaderboard[leaderboard.length - 1].score) {
            leaderboard[leaderboard.length - 1] = PlayerScore(player, score, block.timestamp);
            _sortLeaderboard();
            emit LeaderboardUpdated(player, score, _getRank(player, score));
        }
    }

    /**
     * @dev Simple bubble sort for the leaderboard (acceptable for size 10).
     */
    function _sortLeaderboard() internal {
        for (uint i = 0; i < leaderboard.length; i++) {
            for (uint j = i + 1; j < leaderboard.length; j++) {
                if (leaderboard[j].score > leaderboard[i].score) {
                    PlayerScore memory temp = leaderboard[i];
                    leaderboard[i] = leaderboard[j];
                    leaderboard[j] = temp;
                }
            }
        }
    }

    /**
     * @dev Helper to find rank of a specific score entry
     */
    function _getRank(address player, uint256 score) internal view returns (uint256) {
        for (uint i = 0; i < leaderboard.length; i++) {
            if (leaderboard[i].player == player && leaderboard[i].score == score) {
                return i + 1;
            }
        }
        return 0;
    }

    /**
     * @dev Get the full leaderboard.
     */
    function getLeaderboard() external view returns (PlayerScore[] memory) {
        return leaderboard;
    }
}
