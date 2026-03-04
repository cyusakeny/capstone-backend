// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract CrimeSystem {

    // ================= ENUMS =================

    enum ReportStatus {
        SUBMITTED,
        ACCEPTED,
        REJECTED,
        UNDER_REVIEW,
        ASSIGNED
    }

    enum ActionType { 
        REPORT_CREATED, 
        STATUS_UPDATED, 
        EVIDENCE_ADDED,
        USER_REGISTERED
    }

    // ================= STRUCTS =================

    struct User {
        bytes32 userHash;
        string userId;
        string firstName;
        string lastName;
        uint256 registeredAt;
        bool exists;
    }

    struct Report {
        string reportId;
        bytes32 reporterHash;      // 🔥 back to hash
        string title;
        bytes32 reportHash;
        ReportStatus status;
        uint256 createdAt;
        uint256 updatedAt;
        bool exists;
    }

    struct Evidence {
        string evidenceId;
        string reportId;
        bytes32 fileHash;
        string fileType;
        uint256 uploadedAt;
        bool exists;
    }

    struct AuditEntry {
        string logId;
        string reportId;
        string reportTitle;        // 🔥 snapshot
        ActionType actionType;
        string performedByUserId;  // 🔥 kept as string
        bytes32 detailsHash;
        uint256 timestamp;
        bool exists;
    }

    // ================= STORAGE =================

    mapping(bytes32 => User) private users;

    mapping(string => Report) private reports;
    mapping(bytes32 => string[]) private reportsByReporter;
    mapping(string => string[]) private reportsByTitle;

    mapping(string => Evidence) private evidences;
    mapping(string => string[]) private evidencesByReport;

    mapping(string => AuditEntry) private auditEntries;
    mapping(string => string[]) private auditsByUser;
    mapping(string => string[]) private auditsByReport;

    // ================= USER =================

    function createUser(
        bytes32 _userHash,
        string memory _userId,
        string memory _firstName,
        string memory _lastName
    ) external {
        require(!users[_userHash].exists, "User exists");

        users[_userHash] = User(
            _userHash,
            _userId,
            _firstName,
            _lastName,
            block.timestamp,
            true
        );
    }

    function getUser(bytes32 _userHash)
        external
        view
        returns (User memory)
    {
        require(users[_userHash].exists, "User not found");
        return users[_userHash];
    }

    // ================= REPORT =================

    function createReport(
        string memory _reportId,
        bytes32 _reporterHash,
        string memory _title,
        bytes32 _reportHash
    ) external {
        require(!reports[_reportId].exists, "Report exists");

        reports[_reportId] = Report(
            _reportId,
            _reporterHash,
            _title,
            _reportHash,
            ReportStatus.SUBMITTED,
            block.timestamp,
            block.timestamp,
            true
        );

        reportsByReporter[_reporterHash].push(_reportId);
        reportsByTitle[_title].push(_reportId);
    }

    function updateReportStatus(
        string memory _reportId,
        ReportStatus _newStatus
    ) external {
        require(reports[_reportId].exists, "Report not found");

        reports[_reportId].status = _newStatus;
        reports[_reportId].updatedAt = block.timestamp;
    }

    function getReport(string memory _reportId)
        external
        view
        returns (Report memory)
    {
        require(reports[_reportId].exists, "Report not found");
        return reports[_reportId];
    }

    function getReportsByReporter(bytes32 _reporterHash)
        external
        view
        returns (Report[] memory)
    {
        string[] memory ids = reportsByReporter[_reporterHash];
        uint256 length = ids.length;

        Report[] memory result = new Report[](length);

        for (uint256 i = 0; i < length; i++) {
            result[i] = reports[ids[i]];
        }

        return result;
    }

    function getReportsByTitle(string memory _title)
        external
        view
        returns (Report[] memory)
    {
        string[] memory ids = reportsByTitle[_title];
        uint256 length = ids.length;

        Report[] memory result = new Report[](length);

        for (uint256 i = 0; i < length; i++) {
            result[i] = reports[ids[i]];
        }

        return result;
    }

    // ================= EVIDENCE =================

    function createEvidence(
        string memory _evidenceId,
        string memory _reportId,
        bytes32 _fileHash,
        string memory _fileType
    ) external {
        require(!evidences[_evidenceId].exists, "Evidence exists");
        require(reports[_reportId].exists, "Report not found");

        evidences[_evidenceId] = Evidence(
            _evidenceId,
            _reportId,
            _fileHash,
            _fileType,
            block.timestamp,
            true
        );

        evidencesByReport[_reportId].push(_evidenceId);
    }

    function getEvidence(string memory _evidenceId)
        external
        view
        returns (Evidence memory)
    {
        require(evidences[_evidenceId].exists, "Evidence not found");
        return evidences[_evidenceId];
    }

    function getEvidenceByReport(string memory _reportId)
        external
        view
        returns (Evidence[] memory)
    {
        string[] memory ids = evidencesByReport[_reportId];
        uint256 length = ids.length;

        Evidence[] memory result = new Evidence[](length);

        for (uint256 i = 0; i < length; i++) {
            result[i] = evidences[ids[i]];
        }

        return result;
    }

    // ================= AUDIT =================

    function createAuditEntry(
        string memory _logId,
        string memory _reportId,
        ActionType _actionType,
        string memory _performedByUserId,
        bytes32 _detailsHash
    ) external {
        require(!auditEntries[_logId].exists, "Audit exists");
        require(reports[_reportId].exists, "Report not found");

        auditEntries[_logId] = AuditEntry(
            _logId,
            _reportId,
            reports[_reportId].title,
            _actionType,
            _performedByUserId,
            _detailsHash,
            block.timestamp,
            true
        );

        auditsByUser[_performedByUserId].push(_logId);
        auditsByReport[_reportId].push(_logId);
    }

    function getAuditEntry(string memory _logId)
        external
        view
        returns (AuditEntry memory)
    {
        require(auditEntries[_logId].exists, "Audit not found");
        return auditEntries[_logId];
    }

    function getAuditEntriesByUser(string memory _userId)
        external
        view
        returns (AuditEntry[] memory)
    {
        string[] memory ids = auditsByUser[_userId];
        uint256 length = ids.length;

        AuditEntry[] memory result = new AuditEntry[](length);

        for (uint256 i = 0; i < length; i++) {
            result[i] = auditEntries[ids[i]];
        }

        return result;
    }

    function getAuditEntriesByReport(string memory _reportId)
        external
        view
        returns (AuditEntry[] memory)
    {
        string[] memory ids = auditsByReport[_reportId];
        uint256 length = ids.length;

        AuditEntry[] memory result = new AuditEntry[](length);

        for (uint256 i = 0; i < length; i++) {
            result[i] = auditEntries[ids[i]];
        }

        return result;
    }
}