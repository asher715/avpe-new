Role: Senior Frontend Engineer / UX Designer
Task: Modernize a legacy "Master-Detail" desktop application into a clean, modern React web application.
Tech Stack: React, Tailwind CSS, Lucide-React (Icons).
Design System: Clean, flat, enterprise-modern (similar to Linear or shadcn/ui).

# Project Overview

I need to rewrite a Project Management tool originally built in MS Access/VB6. The app focuses on tracking construction/engineering projects (Fire Protection).
The goal is to move from a cluttered "gray box" interface to a clean, white/light-gray modern UI while retaining high data density.

# Layout Requirements

The app must be a Single Page Application with a Vertical Split Layout:

Top Pane (50-60% height): The "Detail View" of the currently selected project.

Middle Bar: Action buttons and Filters.

Bottom Pane (remaining height): The "Data Grid" (Scrollable list of projects).

# Data Model (TypeScript Interface)

Please generate mock data for 20-30 projects using this structure:

interface Project {
  id: string; // e.g., "7956"
  // Core Info
  projectNumber: string;
  projectName: string;
  customerName: string;
  address: string;
  city: string;
  ahj: string; // Authority Having Jurisdiction (e.g., "San Bernardino County F.D.")
  waterAgency: string;
  
  // Dates & Status
  startDate: string;
  endDate?: string;
  state: string; // e.g., "Rdy For Work", "Done", "Blocked"
  stateChangedDate: string;
  isDelivered: boolean;
  isActive: boolean;
  
  // Technical Details
  nfpaStandard: string; // e.g., "13D", "13R"
  projectType: string; // e.g., "House", "Commercial"
  isTI: boolean; // Tenant Improvement
  
  // Checklists (The "PDF" and "CAD" sections in the image)
  hasArch: boolean;
  hasStruct: boolean;
  hasElec: boolean;
  hasMech: boolean;
  
  // Meta
  notes: Note[]; // Array of timestamped notes
}


# UI Sections (Detail View)

Organize the Top Pane into 3 clean columns or cards to maintain density without clutter:

Column 1: Identity & Location

Fields: Number, Dates, Customer, Project Name.

Location Card: Address, City, AHJ, Water Agency.

Actions: Include small icon buttons for "Map", "Email", "Folder".

Column 2: Technical & Specs

Files/Checklist Card: A clean grid of toggles/checkboxes for Arch, Struct, Elec, Mech (replacing the "PDF" and "CAD" frames).

Specs Card: NFPA dropdown, Project Type dropdown, Water Info input.

Column 3: Workflow & Notes

Current State: A clear status badge or dropdown (e.g., "Ready for Work").

Notes Widget: A scrollable list of notes with a "New Note" input at the bottom.

Time Tracker: A simplified summary (e.g., "Total Hours: 12").

# The Data Grid (Bottom Pane)

A dense table view.

Sticky Header.

Columns: No, Start Date, Customer, Project Name, City, State, Active.

Interaction: Clicking a row must immediately populate the Top Pane (Detail View).

# Functional Requirements (Mock)

Selection: Clicking a row in the bottom table updates the top view immediately.

Filtering: Implement the "Active" toggle and a simple "Text Search" that filters by Customer or Project Name.

Editing: Inputs in the top pane should update the state in memory (allowing me to type and see updates in the table).

# Visual Style & UX

Palette: Use a white background with light gray borders (Slate-200).

Spacing: Use standard Tailwind spacing (p-4, gap-4).

Forms: Input fields should have subtle borders and clear focus states (Blue-500).

Status Indicators: Use color sparingly. Use status badges (Green for Active/Ready, Gray for Done, Red for Blocked) to provide quick visual scanning.

Typography: Clean sans-serif font (Inter or System Default).