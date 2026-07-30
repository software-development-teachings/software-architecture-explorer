export const architectureData = {
  contexts: {
    "engineering-context": {
      id: "engineering-context",
      name: "Engineering Bounded Context",
      role: "Core Subdomain",
      description: "Handles load modeling, calculation, system design, recommendation, and governance.",
      upstream: ["customer-context", "geographic-context", "product-context"],
      downstream: ["proposal-context", "sales-context", "operations-context", "analytics-context", "installation-context"],
      
      processes: [
        {
          id: "P1",
          name: "Engineering Project Management",
          description: "Establishes, tracks, configures, and manages project revisions, engineering assumptions, and requirements.",
          l1_dfd: "Inputs: Customer Profile, Site Info -> Aggregate: Engineering Project -> Outputs: Project Status, Activity Log",
          l2_dfd: "P1.1 Capture Profile -> P1.2 Validate Constraints -> P1.3 Manage Revisions -> P1.4 Configure Assumptions -> P1.5 Approve Project",
          features: [
            {
              id: "P1-01",
              title: "Create Engineering Project",
              actor: "Solar Design Engineer",
              stories: [
                {
                  id: "US-P1-01",
                  title: "Initialize Solar Engineering Project",
                  description: "As a Solar Design Engineer, I want to create a new project using customer profile data so I can begin technical assessment.",
                  gherkin: [
                    {
                      scenario: "Successfully create project with valid site coordinates",
                      given: "A valid Customer Engineering Profile and site coordinates exist",
                      when: "The engineer triggers 'Create Engineering Project'",
                      then: "A new Engineering Project Aggregate is initialized in Draft status",
                      status: "PASS"
                    },
                    {
                      scenario: "Reject project creation when site location is invalid",
                      given: "Coordinates are outside supported geographic boundaries",
                      when: "The engineer triggers 'Create Engineering Project'",
                      then: "System displays 'Unsupported Location' validation error",
                      status: "FAIL"
                    }
                  ]
                }
              ]
            },
            {
              id: "P1-14",
              title: "Approve Engineering Project",
              actor: "Engineering Manager",
              stories: [
                {
                  id: "US-P1-14",
                  title: "Manager Approval for Engineering Project",
                  description: "As an Engineering Manager, I want to approve projects so downstream processes can begin system design.",
                  gherkin: [
                    {
                      scenario: "Approve validated engineering project",
                      given: "All project constraints and requirements are fully validated",
                      when: "Manager clicks 'Approve Project'",
                      then: "Project transitions to Approved state and emits EngineeringProjectApproved event",
                      status: "PASS"
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: "P2",
          name: "Electrical Load Modelling",
          description: "Captures customer appliance usage, critical loads, and builds electrical load profiles.",
          l1_dfd: "Inputs: Appliance Catalogue, Usage Data -> Aggregate: Load Model -> Outputs: Daily Load Profile, Surge Demand",
          l2_dfd: "P2.1 Browse Catalogue -> P2.2 Configure Appliances -> P2.3 Define Critical Loads -> P2.4 Build Load Profile -> P2.5 Validate Model",
          features: [
            {
              id: "P2-06",
              title: "Build Electrical Load Model",
              actor: "Solar Design Engineer",
              stories: [
                {
                  id: "US-P2-06",
                  title: "Generate Load Profile",
                  description: "As a Solar Design Engineer, I want to calculate 24-hour load profiles to size batteries and inverters.",
                  gherkin: [
                    {
                      scenario: "Calculate hourly load curve from selected appliances",
                      given: "An array of configured customer appliances with usage hours",
                      when: "The system builds the load model",
                      then: "Peak kW demand and daily kWh total energy demand are computed",
                      status: "PASS"
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: "P3",
          name: "Engineering Calculations",
          description: "Executes solar design physics formulas (array tilt, temperature derating, surge factor, DoD).",
          l1_dfd: "Inputs: Site Irradiance, Load Model -> Engine: Calculations -> Outputs: Inverter/Battery Sizing Metrics",
          l2_dfd: "P3.1 Perform Calculations -> P3.2 Apply Regional Factors -> P3.3 Sizing Calculations -> P3.4 Estimate Future Demand -> P3.5 Publish Metrics",
          features: [
            {
              id: "P3-01",
              title: "Perform Engineering Calculations",
              actor: "System",
              stories: [
                {
                  id: "US-P3-01",
                  title: "Automated Solar & Battery Sizing",
                  description: "As the System, I calculate required PV capacity and battery bank kWh based on site solar irradiance.",
                  gherkin: [
                    {
                      scenario: "Derate solar production based on temperature coefficients",
                      given: "Site ambient temperature of 40°C and panel temperature coefficient -0.35%/°C",
                      when: "System calculates array power yield",
                      then: "Output power is derated by 5.25%",
                      status: "PASS"
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: "P4",
          name: "System Design",
          description: "Designs PV solar arrays, battery storage systems, backup strategies, and installation packages.",
          l1_dfd: "Inputs: Roof Assessment, Engineering Metrics -> Aggregate: System Design -> Outputs: Design Package",
          l2_dfd: "P4.1 Inverter Design -> P4.2 Battery Design -> P4.3 Solar Array Design -> P4.4 Roof Assessment -> P4.5 Generate Design Package",
          features: [
            {
              id: "P4-12",
              title: "Generate Engineering Design Package",
              actor: "Engineering Reviewer",
              stories: [
                {
                  id: "US-P4-12",
                  title: "Package System Design for Hand-off",
                  description: "As an Engineering Reviewer, I want to generate a complete design package for installation.",
                  gherkin: [
                    {
                      scenario: "Produce complete design package with string layout and single line diagram",
                      given: "PV modules, battery bank, and inverter selections are finalized",
                      when: "Reviewer generates engineering design package",
                      then: "System emits EngineeringDesignPackagePublished event",
                      status: "PASS"
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: "P5",
          name: "Recommendation Engine",
          description: "Matches, ranks, and bundles product equipment based on system constraints and customer budget.",
          l1_dfd: "Inputs: Equipment Requirements, Product Catalogue -> Engine: Matcher/Ranker -> Outputs: Product Recommendations",
          l2_dfd: "P5.1 Generate Recommendations -> P5.2 Match/Rank Products -> P5.3 Assemble Bundles -> P5.4 Assess Confidence -> P5.5 Finalize Selections",
          features: [
            {
              id: "P5-02",
              title: "Match and Rank Products",
              actor: "System",
              stories: [
                {
                  id: "US-P5-02",
                  title: "Rank Hardware Configurations",
                  description: "As the System, I rank compatible hardware bundles by cost efficiency, warranty, and brand preference.",
                  gherkin: [
                    {
                      scenario: "Rank top 3 matching solar hardware bundles",
                      given: "10 compatible equipment permutations are found",
                      when: "System executes recommendation algorithm",
                      then: "Top 3 solutions are selected and scored with confidence metrics",
                      status: "PASS"
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: "P6",
          name: "Engineering Governance",
          description: "Performs validation rules, warning detection, safety compliance check, and certification.",
          l1_dfd: "Inputs: System Design, Recommendation -> Aggregate: Governance -> Outputs: Final Approved Engineering Design",
          l2_dfd: "P6.1 Validate Solution -> P6.2 Detect Warnings -> P6.3 Assess Readiness -> P6.4 Certify Design -> P6.5 Publish Outputs",
          features: [
            {
              id: "P6-07",
              title: "Certify Engineering Design",
              actor: "Engineering Manager",
              stories: [
                {
                  id: "US-P6-07",
                  title: "Manager Certification",
                  description: "As an Engineering Manager, I want to sign off on a design package to ensure compliance.",
                  gherkin: [
                    {
                      scenario: "Certify design without critical safety warnings",
                      given: "Zero critical electrical code warnings exist in validation report",
                      when: "Manager triggers Certify Design",
                      then: "System marks design as Certified and emits FinalEngineeringDesignPublished",
                      status: "PASS"
                    }
                  ]
                }
              ]
            }
          ]
        }
      ],
      
      events: [
        {
          id: "ENG-003",
          name: "EngineeringProjectApproved",
          producer: "Engineering Context (P1.5)",
          consumer: "Proposal Context",
          pattern: "Domain Event",
          deliveryGuarantee: "At Least Once",
          idempotency: "Required",
          payloadSchema: {
            projectId: "UUID",
            customerId: "UUID",
            approvedBy: "STRING",
            timestamp: "ISO-8601 UTC"
          }
        },
        {
          id: "ENG-028",
          name: "FinalEngineeringDesignPublished",
          producer: "Engineering Context (P6.5)",
          consumer: "Proposal Context",
          pattern: "Domain Event",
          deliveryGuarantee: "At Least Once",
          idempotency: "Required",
          payloadSchema: {
            projectId: "UUID",
            designVersion: "STRING",
            productRecommendations: "ARRAY<EquipmentItem>",
            validationReport: "OBJECT",
            confidenceScore: "FLOAT (0.0 - 1.0)"
          }
        },
        {
          id: "ENG-031",
          name: "InstallationDesignPackagePublished",
          producer: "Engineering Context (P6.5)",
          consumer: "Installation / Project Delivery Context",
          pattern: "Domain Event",
          deliveryGuarantee: "At Least Once",
          idempotency: "Required",
          payloadSchema: {
            projectId: "UUID",
            finalSystemDesign: "OBJECT",
            equipmentList: "ARRAY",
            criticalLoadDesign: "OBJECT",
            backupStrategy: "OBJECT",
            engineeringWarnings: "ARRAY<WarningItem>"
          }
        }
      ]
    },
    
    // Neighboring Context Stubs
    "customer-context": { id: "customer-context", name: "Customer Context", role: "Upstream Context" },
    "geographic-context": { id: "geographic-context", name: "Geographic Context", role: "Upstream Context" },
    "product-context": { id: "product-context", name: "Product Context", role: "Upstream Context" },
    "proposal-context": { id: "proposal-context", name: "Proposal Context", role: "Downstream Context" },
    "sales-context": { id: "sales-context", name: "Sales Context", role: "Downstream Context" },
    "operations-context": { id: "operations-context", name: "Operations Context", role: "Downstream Context" },
    "analytics-context": { id: "analytics-context", name: "Analytics Context", role: "Downstream Context" },
    "installation-context": { id: "installation-context", name: "Installation Context", role: "Downstream Context" }
  }
};
