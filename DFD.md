# Data Flow Diagram (DFD) - Hostel Management System

This document provides a Data Flow Diagram (DFD) for the Hostel Management System, illustrating how data moves through the system.

## Level 0: Context Diagram
The Context Diagram shows the system as a single process and its interaction with external entities.

```mermaid
graph LR
    Student((Student))
    Admin((Admin/Staff))
    System[[Hostel Management System]]

    Student -- "Login Credentials, Registration Info, Complaints, Fees" --> System
    System -- "Attendance Records, Notice Updates, Fee Status, Room Info" --> Student

    Admin -- "User Management, Hostel Setup, Student Allocation, Notices" --> System
    System -- "System Reports, Student Data, Complaint Status, Stats" --> Admin
```

## Level 1: Data Flow Diagram
The Level 1 DFD breaks down the system into its major processes and shows the data stores.

```mermaid
graph TD
    %% External Entities
    S((Student))
    A((Admin/Staff))

    %% Processes
    P1[P1: Auth & User Management]
    P2[P2: Student Profile Management]
    P3[P3: Hostel & Room Management]
    P4[P4: Attendance Management]
    P5[P5: Fee Management]
    P6[P6: Complaint Management]
    P7[P7: Notice & Notification Management]

    %% Data Stores
    D1[(D1: User DB)]
    D2[(D2: Student DB)]
    D3[(D3: Hostel/Room DB)]
    D4[(D4: Attendance DB)]
    D5[(D5: Fee DB)]
    D6[(D6: Complaint DB)]
    D7[(D7: Notice/Notification DB)]

    %% Data Flows - P1
    S -- "Login/Register" --> P1
    A -- "Manage Users" --> P1
    P1 <--> D1

    %% Data Flows - P2
    A -- "Register/Update Student" --> P2
    P2 <--> D2
    P2 <--> D1

    %% Data Flows - P3
    A -- "Hostel/Room Setup" --> P3
    A -- "Allocate Rooms" --> P3
    P3 <--> D3
    S -- "View Room Info" --> P3

    %% Data Flows - P4
    A -- "Mark/View Attendance" --> P4
    S -- "View Attendance" --> P4
    P4 <--> D4

    %% Data Flows - P5
    S -- "Submit Fee" --> P5
    A -- "Verify/Manage Fees" --> P5
    P5 <--> D5

    %% Data Flows - P6
    S -- "File Complaint" --> P6
    A -- "Resolve Complaint" --> P6
    P6 <--> D6

    %% Data Flows - P7
    A -- "Post Notice" --> P7
    P7 <--> D7
    S -- "Read Notices" --> P7
```

## Process Descriptions

| Process | Description |
| --- | --- |
| **P1: Auth & User Management** | Handles user registration, login, and profile updates. Validates roles (Student, Admin, Staff). |
| **P2: Student Management** | Manages detailed student records, enrollment numbers, and academic information. |
| **P3: Hostel & Room Management** | Handles the creation of hostel buildings, room types, and the allocation of students to specific rooms. |
| **P4: Attendance Management** | Records daily attendance for students and allows both students and admins to track history. |
| **P5: Fee Management** | Tracks hostel fee structures, payments made by students, and pending dues. |
| **P6: Complaint Management** | Allows students to report issues and enables staff/admins to track and resolve them. |
| **P7: Notice Management** | A system for broadcasting announcements and notifications to all or specific users. |
