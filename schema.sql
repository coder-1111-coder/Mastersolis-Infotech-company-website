-- filename: schema.sql

-- Database setup (example for MySQL)

-- Table to store job applications
CREATE TABLE applications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    jobId VARCHAR(50) NOT NULL,
    applicantName VARCHAR(255) NOT NULL,
    applicantEmail VARCHAR(255) NOT NULL,
    applicantPhone VARCHAR(50) NOT NULL,
    resumeText TEXT NOT NULL,
    matchScore INT,
    appliedDate DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Note: You must run this script against your MySQL database 
-- (e.g., using a tool like MySQL Workbench or the `mysql` command line).