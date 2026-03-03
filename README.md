<h1>Multi-API Data Aggregator</h1>

<p>
  A production-ready web application that aggregates data from multiple APIs and displays them in a beautiful, real-time dashboard.
  The application fetches weather data, news headlines, and cryptocurrency prices, stores them in a Supabase database, and provides
  historical trend visualization.
</p>

<hr />

<h2>Features</h2>
<ul>
  <li><strong>Real-time Data Aggregation</strong>: Automatically fetches data from OpenWeatherMap, NewsAPI, and CoinGecko every 60 minutes</li>
  <li><strong>Modern Dashboard</strong>: Beautiful React frontend with real-time data cards and status monitoring</li>
  <li><strong>Historical Trends</strong>: Interactive charts showing temperature and cryptocurrency price trends over 24 hours</li>
  <li><strong>Robust Error Handling</strong>: Comprehensive retry logic with exponential backoff for failed API requests</li>
  <li><strong>API Monitoring</strong>: Track API health, success rates, and last fetch times</li>
  <li><strong>Auto-refresh</strong>: Dashboard automatically refreshes every 5 minutes</li>
  <li><strong>Manual Triggers</strong>: Fetch new data on-demand with a single click</li>
</ul>

<hr />

<h2>Tech Stack</h2>

<h3>Backend</h3>
<ul>
  <li><strong>Python Flask</strong>: RESTful API server</li>
  <li><strong>Supabase</strong>: PostgreSQL database for data persistence</li>
  <li><strong>APScheduler</strong>: Automated background job scheduling</li>
  <li><strong>Requests</strong>: HTTP library for API calls</li>
</ul>

<h3>Frontend</h3>
<ul>
  <li><strong>React + TypeScript</strong>: Modern UI framework</li>
  <li><strong>Vite</strong>: Fast build tool and dev server</li>
  <li><strong>Recharts</strong>: Data visualization library</li>
  <li><strong>Tailwind CSS</strong>: Utility-first CSS framework</li>
  <li><strong>Lucide React</strong>: Beautiful icon library</li>
</ul>

<hr />

<h2>Prerequisites</h2>

<p>Before you begin, ensure you have the following installed:</p>
<ul>
  <li><strong>Node.js</strong> (v18 or higher)</li>
  <li><strong>Python</strong> (v3.9 or higher)</li>
  <li><strong>pip</strong> (Python package manager)</li>
</ul>

<p>You'll also need API keys from:</p>
<ol>
  <li><strong>OpenWeatherMap</strong>: <a href="https://openweathermap.org/api" target="_blank" rel="noreferrer">Sign up here</a></li>
  <li><strong>NewsAPI</strong>: <a href="https://newsapi.org/register" target="_blank" rel="noreferrer">Get your key here</a></li>
  <li><strong>CoinGecko</strong>: No API key required (free tier)</li>
</ol>

<p>Your Supabase database is already configured and available.</p>

<hr />

<h2>Installation</h2>

<h3>1. Clone and Setup Environment</h3>
<pre><code># Navigate to project directory
cd project

# Copy environment example file
cp .env.example .env</code></pre>

<h3>2. Configure Environment Variables</h3>

<p>Edit the <code>.env</code> file and add your API keys:</p>

<pre><code># Supabase Configuration (already configured)
SUPABASE_URL=your_supabase_url_here
SUPABASE_KEY=your_supabase_anon_key_here

# API Keys (you need to obtain these)
OPENWEATHER_API_KEY=your_openweathermap_api_key_here
NEWS_API_KEY=your_newsapi_key_here

# Application Configuration (optional, has defaults)
FLASK_PORT=5001
FETCH_INTERVAL_SECONDS=3600
WEATHER_CITY=New York
FLASK_ENV=development</code></pre>

<h3>3. Install Backend Dependencies</h3>
<pre><code># Create Python virtual environment
python3 -m venv venv

# Activate virtual environment
# On macOS/Linux:
source venv/bin/activate
# On Windows:
# venv\Scripts\activate

# Install Python packages
pip install -r backend/requirements.txt</code></pre>

<h3>4. Install Frontend Dependencies</h3>
<pre><code># Install Node packages (already done if you're in the project)
npm install</code></pre>

<hr />

<h2>Running the Application</h2>

<p>
  You'll need to run both the Flask backend and React frontend simultaneously in separate terminal windows.
</p>

<h3>Terminal 1: Start Flask Backend</h3>
<pre><code># Activate virtual environment (if not already activated)
source venv/bin/activate

# Start Flask server
python -m backend.app</code></pre>

<p>The Flask server will start on <code>http://localhost:5001</code> and immediately:</p>
<ul>
  <li>Validate your configuration</li>
  <li>Initialize the scheduler</li>
  <li>Fetch initial data from all APIs</li>
  <li>Begin scheduled fetching every 60 minutes</li>
</ul>

<h3>Terminal 2: Start React Frontend</h3>
<pre><code># Start Vite dev server
npm run dev</code></pre>

<p>The React app will start on <code>http://localhost:5173</code></p>

<h3>Access the Application</h3>
<p>Open your browser and navigate to <code>http://localhost:5173</code></p>

<hr />

<h2>API Endpoints</h2>

<p>The Flask backend provides the following REST API endpoints:</p>

<table>
  <thead>
    <tr>
      <th align="left">Endpoint</th>
      <th align="left">Method</th>
      <th align="left">Description</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><code>/api/health</code></td><td>GET</td><td>Health check endpoint</td></tr>
    <tr><td><code>/api/weather/latest</code></td><td>GET</td><td>Get most recent weather data</td></tr>
    <tr><td><code>/api/news/latest?limit=10</code></td><td>GET</td><td>Get latest news headlines</td></tr>
    <tr><td><code>/api/crypto/latest</code></td><td>GET</td><td>Get current cryptocurrency prices</td></tr>
    <tr><td><code>/api/history/weather?hours=24</code></td><td>GET</td><td>Get weather data history</td></tr>
    <tr><td><code>/api/history/crypto?hours=24</code></td><td>GET</td><td>Get crypto price history</td></tr>
    <tr><td><code>/api/status</code></td><td>GET</td><td>Get API health status and statistics</td></tr>
    <tr><td><code>/api/fetch/trigger</code></td><td>POST</td><td>Manually trigger data fetch from all APIs</td></tr>
  </tbody>
</table>

<h3>Example API Response</h3>
<pre><code>{
  "success": true,
  "data": {
    "id": "uuid",
    "timestamp": "2024-03-01T12:00:00Z",
    "city": "New York",
    "temperature": 72.5,
    "conditions": "Clear Sky"
  },
  "error": null
}</code></pre>

<hr />

<h2>Database Schema</h2>

<p>The application uses Supabase (PostgreSQL) with the following tables:</p>

<h3><code>weather_data</code></h3>
<ul>
  <li><code>id</code> (uuid): Unique identifier</li>
  <li><code>timestamp</code> (timestamptz): Fetch timestamp</li>
  <li><code>city</code> (text): City name</li>
  <li><code>temperature</code> (decimal): Temperature in Fahrenheit</li>
  <li><code>conditions</code> (text): Weather description</li>
  <li><code>created_at</code> (timestamptz): Record creation time</li>
</ul>

<h3><code>news_data</code></h3>
<ul>
  <li><code>id</code> (uuid): Unique identifier</li>
  <li><code>timestamp</code> (timestamptz): Fetch timestamp</li>
  <li><code>headline</code> (text): Article headline</li>
  <li><code>source</code> (text): News source name</li>
  <li><code>url</code> (text): Article URL</li>
  <li><code>published_at</code> (timestamptz): Publication time</li>
  <li><code>created_at</code> (timestamptz): Record creation time</li>
</ul>

<h3><code>crypto_data</code></h3>
<ul>
  <li><code>id</code> (uuid): Unique identifier</li>
  <li><code>timestamp</code> (timestamptz): Fetch timestamp</li>
  <li><code>coin_name</code> (text): Cryptocurrency name</li>
  <li><code>symbol</code> (text): Symbol (BTC, ETH)</li>
  <li><code>price_usd</code> (decimal): Price in USD</li>
  <li><code>created_at</code> (timestamptz): Record creation time</li>
</ul>

<h3><code>api_logs</code></h3>
<ul>
  <li><code>id</code> (uuid): Unique identifier</li>
  <li><code>api_name</code> (text): API name</li>
  <li><code>timestamp</code> (timestamptz): Call timestamp</li>
  <li><code>status</code> (text): Success or error</li>
  <li><code>response_time</code> (decimal): Response time in seconds</li>
  <li><code>error_message</code> (text): Error details if failed</li>
  <li><code>created_at</code> (timestamptz): Record creation time</li>
</ul>

<hr />

<h2>Configuration Options</h2>

<p>All configuration is managed through environment variables in the <code>.env</code> file:</p>
<ul>
  <li><strong>FLASK_PORT</strong>: Port for Flask server (default: 5001)</li>
  <li><strong>FETCH_INTERVAL_SECONDS</strong>: How often to fetch API data (default: 3600 = 60 minutes)</li>
  <li><strong>WEATHER_CITY</strong>: City for weather data (default: "New York")</li>
  <li><strong>FLASK_ENV</strong>: Environment mode - "development" or "production"</li>
</ul>

<hr />

<h2>Logging</h2>

<p>The application uses comprehensive logging:</p>
<ul>
  <li><strong>Console Logs</strong>: Real-time logging output in terminal</li>
  <li><strong>backend/logs/app.log</strong>: General application logs (max 10MB, 5 backups)</li>
  <li><strong>backend/logs/error.log</strong>: Error-only logs with full tracebacks</li>
</ul>

<p>Logs include:</p>
<ul>
  <li>API request attempts and results</li>
  <li>Scheduler job executions</li>
  <li>Database operations</li>
  <li>Error details with timestamps</li>
</ul>

<hr />

<h2>Error Handling</h2>

<p>The application implements robust error handling:</p>
<ol>
  <li><strong>Retry Logic</strong>: Failed API requests retry up to 3 times with exponential backoff</li>
  <li><strong>Graceful Degradation</strong>: UI shows friendly error messages when data is unavailable</li>
  <li><strong>Independent Fetches</strong>: Each API fetch is independent - one failure doesn't affect others</li>
  <li><strong>Rate Limit Handling</strong>: Respects API rate limits and logs issues</li>
  <li><strong>Database Error Recovery</strong>: Continues operation even if logging fails</li>
</ol>

<hr />

<h2>Production Deployment</h2>

<p>For production deployment:</p>

<ol>
  <li>
    <strong>Update Environment</strong>:
    <pre><code>FLASK_ENV=production</code></pre>
  </li>
  <li>
    <strong>Use Gunicorn</strong> (instead of Flask dev server):
    <pre><code>gunicorn -w 4 -b 0.0.0.0:5001 backend.app:app</code></pre>
  </li>
  <li>
    <strong>Build Frontend</strong>:
    <pre><code>npm run build</code></pre>
  </li>
  <li><strong>Serve Static Files</strong>: Use nginx or similar to serve the built frontend</li>
  <li><strong>Process Management</strong>: Use systemd, supervisor, or PM2 to keep the backend running</li>
</ol>

<hr />

<h2>Troubleshooting</h2>

<h3>Backend won't start</h3>
<ul>
  <li><strong>Check API keys</strong>: Ensure all required API keys are set in <code>.env</code></li>
  <li><strong>Check Supabase credentials</strong>: Verify <code>SUPABASE_URL</code> and <code>SUPABASE_KEY</code> are correct</li>
  <li><strong>Check Python version</strong>: Ensure Python 3.9 or higher is installed</li>
  <li><strong>Activate virtual environment</strong>: Make sure venv is activated</li>
</ul>

<h3>No data appearing</h3>
<ul>
  <li><strong>Check API quotas</strong>: Some APIs have rate limits or daily quotas</li>
  <li><strong>Check logs</strong>: Review <code>backend/logs/app.log</code> for error messages</li>
  <li><strong>Trigger manual fetch</strong>: Use the "Fetch New Data" button in the UI</li>
  <li><strong>Check network</strong>: Ensure your machine can reach external APIs</li>
</ul>

<h3>Frontend can't connect to backend</h3>
<ul>
  <li><strong>Check backend is running</strong>: Verify Flask is running on port 5001</li>
  <li><strong>Check CORS</strong>: Flask CORS is configured to allow all origins</li>
  <li><strong>Check API URL</strong>: Frontend expects backend at <code>http://localhost:5001</code></li>
</ul>

<h3>Database errors</h3>
<ul>
  <li><strong>Check Supabase credentials</strong>: Verify credentials in <code>.env</code> are correct</li>
  <li><strong>Check network</strong>: Ensure you can reach Supabase servers</li>
  <li><strong>Check RLS policies</strong>: Ensure Row Level Security policies allow operations</li>
</ul>

<hr />

<h2>License</h2>
<p>MIT License - feel free to use this project for any purpose.</p>

<hr />

<h2>Support</h2>
<p>For issues, questions, or contributions, please refer to the project repository.</p>

<hr />

<p><strong>Built with Flask, React, and Supabase</strong></p>
