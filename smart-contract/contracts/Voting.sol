// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";

contract Voting is Ownable {
    struct Proposal {
        uint256 id;
        string description;
        uint256 voteCount;
        bool active;
    }

    uint256 public proposalCount;

    mapping(uint256 => Proposal) public proposals;
    mapping(uint256 => mapping(address => bool)) public hasVoted;

    event ProposalCreated(
        uint256 indexed proposalId,
        string description
    );

    event VoteCast(
        uint256 indexed proposalId,
        address indexed voter
    );

    constructor() Ownable(msg.sender) {}

    function createProposal(
        string memory _description
    ) external {
        require(
            bytes(_description).length > 0,
            "Description required"
        );

        proposalCount++;

        proposals[proposalCount] = Proposal({
            id: proposalCount,
            description: _description,
            voteCount: 0,
            active: true
        });

        emit ProposalCreated(
            proposalCount,
            _description
        );
    }

    function vote(
        uint256 _proposalId
    ) external {
        require(
            _proposalId > 0 &&
                _proposalId <= proposalCount,
            "Proposal not found"
        );

        Proposal storage proposal =
            proposals[_proposalId];

        require(
            proposal.active,
            "Proposal closed"
        );

        require(
            !hasVoted[_proposalId][msg.sender],
            "Already voted"
        );

        proposal.voteCount++;

        hasVoted[_proposalId][msg.sender] = true;

        emit VoteCast(
            _proposalId,
            msg.sender
        );
    }

    function closeProposal(
        uint256 _proposalId
    ) external onlyOwner {
        require(
            _proposalId > 0 &&
                _proposalId <= proposalCount,
            "Proposal not found"
        );

        proposals[_proposalId].active = false;
    }

    function getProposal(
        uint256 _proposalId
    )
        external
        view
        returns (
            uint256,
            string memory,
            uint256,
            bool
        )
    {
        Proposal memory proposal =
            proposals[_proposalId];

        return (
            proposal.id,
            proposal.description,
            proposal.voteCount,
            proposal.active
        );
    }
}
