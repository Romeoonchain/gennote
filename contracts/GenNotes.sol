// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/// @title GenNotes - store per-wallet notes on GenLayer testnet
/// @notice Each saved note costs NOTE_FEE GEN tokens (the native gas token).
///         The fee is forwarded immediately to TREASURY on every save, so the
///         contract never custodies funds.
contract GenNotes {
    struct Note {
        string content;
        uint256 timestamp;
    }

    /// @notice Fee charged per saved memory, in native GEN (wei units).
    uint256 public constant NOTE_FEE = 0.25 ether;

    /// @notice Address that receives every note fee.
    address payable public constant TREASURY =
        payable(0xE0D08ff508aDcB9Edf02F61A686c7b6B519061e4);

    // wallet => list of notes
    mapping(address => Note[]) private _notes;

    event NoteAdded(address indexed user, string content, uint256 timestamp, uint256 feePaid);
    event FeeForwarded(address indexed to, uint256 amount);

    /// @notice Save a new note for the caller. Requires exactly NOTE_FEE GEN attached.
    function addNote(string calldata content) external payable {
        require(msg.value == NOTE_FEE, "send 0.25 GEN");
        require(bytes(content).length > 0, "empty note");

        _notes[msg.sender].push(Note({content: content, timestamp: block.timestamp}));
        emit NoteAdded(msg.sender, content, block.timestamp, msg.value);

        // Forward the fee straight to the treasury — no custody held here.
        (bool ok, ) = TREASURY.call{value: msg.value}("");
        require(ok, "fee forward failed");
        emit FeeForwarded(TREASURY, msg.value);
    }

    /// @notice Fetch every note belonging to `user`
    function getNotes(address user) external view returns (Note[] memory) {
        return _notes[user];
    }
}
