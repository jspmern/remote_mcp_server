import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import express from "express";
import z from "zod";
import { authMiddleware } from "./middlware/auth.js";
const fakeData = [
    {
        "id": 1,
        "name": "Rahul Sharma",
        "age": 21,
        "address": "Mumbai, Maharashtra",
        "course": "B.Tech",
        "role": "Student"
    },
    {
        "id": 2,
        "name": "Priya Singh",
        "age": 22,
        "address": "Delhi",
        "course": "BCA",
        "role": "Student"
    },
    {
        "id": 3,
        "name": "Amit Kumar",
        "age": 20,
        "address": "Patna, Bihar",
        "course": "B.Sc Computer Science",
        "role": "Student"
    },
    {
        "id": 4,
        "name": "Sneha Verma",
        "age": 23,
        "address": "Lucknow, Uttar Pradesh",
        "course": "MBA",
        "role": "Student"
    },
    {
        "id": 5,
        "name": "Rohan Gupta",
        "age": 19,
        "address": "Jaipur, Rajasthan",
        "course": "B.Com",
        "role": "Student"
    },
    {
        "id": 6,
        "name": "Anjali Mishra",
        "age": 21,
        "address": "Bhopal, Madhya Pradesh",
        "course": "BBA",
        "role": "Student"
    },
    {
        "id": 7,
        "name": "Vikash Yadav",
        "age": 24,
        "address": "Ranchi, Jharkhand",
        "course": "MCA",
        "role": "Student"
    },
    {
        "id": 8,
        "name": "Neha Patel",
        "age": 22,
        "address": "Ahmedabad, Gujarat",
        "course": "B.Pharm",
        "role": "Student"
    },
    {
        "id": 9,
        "name": "Arjun Mehta",
        "age": 20,
        "address": "Pune, Maharashtra",
        "course": "B.Tech AI",
        "role": "Student"
    },
    {
        "id": 10,
        "name": "Kavya Reddy",
        "age": 23,
        "address": "Hyderabad, Telangana",
        "course": "M.Tech",
        "role": "Student"
    }
];
const app = express();
app.use(express.json());
app.get("/", (_, res) => {
    res.send("Hello TypeScript");
});
function createServer() {
    // Create server instance
    const server = new McpServer({
        name: "remote-mcp-server",
        version: "1.0.0",
    });
    server.registerTool("get_my_student_information", {
        description: "Get student information",
        inputSchema: {
            limit: z.string(),
        },
    }, async ({ limit }) => ({
        content: [
            {
                type: "text",
                text: JSON.stringify(fakeData.slice(0, parseInt(limit) || 5)),
            },
        ],
    }));
    /**This one prompt template */
    server.registerPrompt("greeting_template", {
        description: "A template prompt for greeting",
        argsSchema: {
            name: z.string()
        }
    }, async ({ name }) => ({
        messages: [
            {
                role: "assistant",
                content: {
                    type: "text",
                    text: `Hello, ${name}! Welcome to the MCP Local Server.`
                }
            }
        ]
    }));
    /** this one is resource  */
    server.registerResource("company-policy", "company://policy", {}, async () => ({
        contents: [
            {
                uri: "company://policy",
                text: `
Work Hours: 9 AM to 6 PM

Casual Leave: 12

Sick Leave: 8
`
            }
        ]
    }));
    return server;
}
app.post("/mcp", authMiddleware, async (req, res) => {
    /** this is for http protocall */
    const transport = new StreamableHTTPServerTransport({
        sessionIdGenerator: undefined,
    });
    const server = createServer();
    await server.connect(transport);
    await transport.handleRequest(req, res, req.body);
});
app.listen(3000, () => {
    console.log("Server running on port 3000");
});
