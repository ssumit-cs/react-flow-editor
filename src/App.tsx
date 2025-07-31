import { ThemeProvider, createTheme } from "@mui/material/styles";
import { CssBaseline, Box, AppBar, Toolbar, Typography, Tabs, Tab } from "@mui/material";
import { useState } from "react";
import { WorkflowManager } from "./Workflow/WorkflowManager";
import { defaultWorkflowJson } from "./Workflow/shared/constants";
import "./styles/workflow.css";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#1976d2",
    },
    text: {
      primary: "#1976d2",
    },
  },
});

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`workflow-tabpanel-${index}`}
      aria-labelledby={`workflow-tab-${index}`}
      className="tab-panel"
      {...other}
    >
      {value === index && children}
    </div>
  );
}

function App() {
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  // Example default workflow JSON for preview
  const exampleDefaultWorkflow = {
    ...defaultWorkflowJson,
    serverNodes: []
  };

  const tabConfig = [
    { label: "Timesheet", instanceId: "timesheet" },
    { label: "Module 1", instanceId: "module1" },
    { label: "Module 2", instanceId: "module2" },
    { label: "Module 3", instanceId: "module3" },
    { label: "Module 4", instanceId: "module4" },
  ];

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box className="app-container">
        {/* Header with Tabs */}
        <AppBar position="static" sx={{ bgcolor: "white", color: "text.primary" }}>
          <Toolbar>
            <Typography variant="h6" sx={{ mr: 3, fontWeight: "bold", color: "primary.main" }}>
              Workflow Editor
            </Typography>
            <Tabs
              value={tabValue}
              onChange={handleTabChange}
              sx={{
                "& .MuiTab-root": {
                  textTransform: "none",
                  fontWeight: 500,
                  minWidth: 120,
                },
                "& .Mui-selected": {
                  color: "primary.main",
                },
              }}
            >
              {tabConfig.map((tab, index) => (
                <Tab
                  key={index}
                  label={tab.label}
                  id={`workflow-tab-${index}`}
                  aria-controls={`workflow-tabpanel-${index}`}
                />
              ))}
            </Tabs>
          </Toolbar>
        </AppBar>

        {/* Tab Content */}
        <Box className="tab-content">
          {tabConfig.map((tab, index) => (
            <TabPanel key={index} value={tabValue} index={index}>
              <WorkflowManager
                instanceId={tab.instanceId}
                defaultWorkflowJson={index === 0 ? exampleDefaultWorkflow : undefined}
              />
            </TabPanel>
          ))}
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
