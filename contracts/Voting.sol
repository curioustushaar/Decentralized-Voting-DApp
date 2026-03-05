// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Election {
    address public ElectionCommission;

    struct Party {
        string name;
        uint totalVote;
    }
    struct Voter {
        bool isRegistered;
        uint age;
        bool hasVoted;
    }
    Party[] public parties;

    mapping(address => Voter) public voters;

    modifier onlyElectionCommission() {
        require(
            ElectionCommission == msg.sender,
            "Your are not from Election Commision"
        );
        _;
    }
    constructor() {
        ElectionCommission = msg.sender;
    }

   // party ka name and voter store krne ke liye
    function registerPoliticalParty(
        string memory _name
    ) public onlyElectionCommission {
        for (uint i = 0; i < parties.length; i++) {
            string memory temName = parties[i].name;

            require(
                keccak256(abi.encodePacked(temName)) !=
                    keccak256(abi.encodePacked(_name)),
                "Party already registered"
            );
        }

        Party memory _newParty = Party({name: _name, totalVote: 0});
        parties.push(_newParty);
    }

     // for register voter
    function registerVoter(address _voter, uint _age) public onlyElectionCommission{
        require(voters[_voter].isRegistered == false , "voter is alredy registerd");
        require(_age >= 18, "Voter is underage");

        voters[_voter].isRegistered = true;
        voters[_voter].age = _age;
    }

    function voting(uint _index) public {
        require(voters[msg.sender].isRegistered== true, "Voter is not registered");
        require(voters[msg.sender].hasVoted == false, "Voter has alredy voted");

        parties[_index].totalVote += 1;
        voters[msg.sender].hasVoted = true;
    }

    function watchResult() public view returns(string memory){
        uint winnerTotalVote = 0;
        uint winnerIndex = 0;

        for(uint i = 0; i < parties.length; i++){
            if(parties[i].totalVote > winnerTotalVote){
                winnerTotalVote = parties[i].totalVote;
                winnerIndex = i;
            }
        }

        Party storage winner = parties[winnerIndex];
        return  winner.name;
    }

}