const state = {
    user: null, // role: 'voter' | 'candidate'
    constituency: null,
};

const screens = {
    splash: `
        <div class="screen" style="align-items:center; justify-content:center; text-align:center;">
            <h1>🗳️ ManifestoHub</h1>
            <p style="color:var(--text-muted); margin-bottom: 30px;">Know Your Candidates. Compare Promises.</p>
            <button class="btn" style="margin-bottom:12px;" onclick="navigate('auth')">Get Started</button>
        </div>
    `,
    auth: `
        <div class="screen">
            <h2>Welcome</h2>
            <p style="color:var(--text-muted); margin-bottom: 24px;">Who are you?</p>
            
            <button class="btn" style="margin-bottom:12px;" onclick="signup('voter')">I am a Voter</button>
            <button class="btn btn-outline" onclick="signup('candidate')">I am a Candidate</button>
        </div>
    `,
    constituency: `
        <div class="screen">
            <h2>Your Constituency</h2>
            <p style="color:var(--text-muted); margin-bottom: 24px;">Find candidates in your area.</p>
            
            <input type="text" class="input-field" placeholder="Search by pincode or name (e.g. Bengaluru)">
            
            <button class="btn" onclick="selectConstituency('Bengaluru South')">Bengaluru South</button>
        </div>
    `,
    voterHome: `
        <div class="screen" style="padding-bottom: 80px;">
            <h2>Bengaluru South Candidates</h2>
            
            <div class="candidate-card" onclick="navigate('candidateProfile')">
                <div class="avatar">👨‍💼</div>
                <div class="details">
                    <h3>Rajesh Kumar <span style="color:#3b82f6; font-size:14px;">✓</span></h3>
                    <p>BJP • Local Leader</p>
                </div>
            </div>
            
            <div class="candidate-card" onclick="navigate('candidateProfile')">
                <div class="avatar">👩‍⚖️</div>
                <div class="details">
                    <h3>Priya Suresh <span style="color:#3b82f6; font-size:14px;">✓</span></h3>
                    <p>INC • Lawyer & Activist</p>
                </div>
            </div>

            <!-- Bottom Nav -->
            <div class="bottom-nav">
                <div class="nav-item active">🏠<br>Home</div>
                <div class="nav-item">🔍<br>Search</div>
                <div class="nav-item">⚖️<br>Compare</div>
                <div class="nav-item">🔖<br>Saved</div>
            </div>
        </div>
    `,
    candidateProfile: `
        <div class="screen" style="padding-bottom: 80px;">
            <button class="btn btn-outline" style="width:fit-content; border:none; padding: 0; margin-bottom:16px;" onclick="navigate('voterHome')">← Back</button>
            
            <div style="text-align:center; margin-bottom:24px;">
                <div style="font-size: 60px;">👨‍💼</div>
                <h2>Rajesh Kumar</h2>
                <p style="color:var(--text-muted)">BJP • Bengaluru South</p>
                <div style="display:flex; justify-content:center; gap: 8px; margin-top:12px;">
                    <button class="btn" style="width: auto; padding: 8px 16px;">🔖 Save</button>
                    <button class="btn btn-outline" style="width: auto; padding: 8px 16px;">↗ Share</button>
                </div>
            </div>
            
            <h3>📋 Manifesto</h3>
            
            <div style="background:var(--bg-card); padding:16px; border-radius:12px; margin-bottom:12px; border:1px solid var(--border)">
                <h4 style="margin-bottom:8px; display:flex; align-items:center; gap:8px;">📚 Education</h4>
                <p style="color:var(--text-muted); font-size:14px;">Build 50 new government schools. Free tablets from Class 6.</p>
            </div>
            
             <div style="background:var(--bg-card); padding:16px; border-radius:12px; margin-bottom:12px; border:1px solid var(--border)">
                <h4 style="margin-bottom:8px; display:flex; align-items:center; gap:8px;">🏥 Healthcare</h4>
                <p style="color:var(--text-muted); font-size:14px;">Free annual health checkups. New trauma center in South area.</p>
            </div>
        </div>
    `,
    candidateDashboard: `
         <div class="screen" style="padding-bottom: 80px;">
            <h2>My Dashboard</h2>
             <p style="color:var(--text-muted); margin-bottom: 24px;">Bengaluru South • Profile Verified ✓</p>

            <h3>Write your Manifesto</h3>
            
            <div style="margin-bottom: 16px;">
                <label style="font-size:14px; display:block; margin-bottom:8px;">📚 Education</label>
                <textarea class="input-field" style="height: 80px;" placeholder="What will you do for education?"></textarea>
            </div>

            <button class="btn" onclick="alert('Manifesto Published!')">Publish Manifesto</button>
            
            <div style="margin-top: 32px;">
                 <h3>Engagement Stats</h3>
                 <div style="display:flex; gap: 16px; margin-top: 16px;">
                     <div style="flex:1; background:var(--bg-card); padding:16px; border-radius:12px; text-align:center; border:1px solid var(--border)">
                        <h4 style="color:var(--primary); font-size:24px;">1,240</h4>
                        <p style="font-size:12px; color:var(--text-muted)">Views</p>
                     </div>
                      <div style="flex:1; background:var(--bg-card); padding:16px; border-radius:12px; text-align:center; border:1px solid var(--border)">
                        <h4 style="color:var(--primary); font-size:24px;">342</h4>
                        <p style="font-size:12px; color:var(--text-muted)">Saves</p>
                     </div>
                 </div>
            </div>
         </div>
    `
};

const appContainer = document.getElementById('app-container');

function navigate(screenName) {
    appContainer.innerHTML = screens[screenName];
}

function signup(role) {
    state.user = { role };
    navigate('constituency');
}

function selectConstituency(name) {
    state.constituency = name;
    if (state.user.role === 'candidate') {
        navigate('candidateDashboard');
    } else {
        navigate('voterHome');
    }
}

// Start app
navigate('splash');
