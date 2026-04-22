document.addEventListener('DOMContentLoaded', () => {
    
    // --- State Management ---
    let state = {
        currentPage: 'landing', // landing, builder
        activeTab: 'edit',      // edit, customize
        currentStep: 1,
        selectedTemplate: 'london',
        data: {
            personal: { title: '', first: '', last: '', email: '', phone: '', city: '', country: '' },
            summary: '',
            experience: [],
            education: [],
            skills: []
        }
    };

    // --- DOM Elements ---
    const landing = document.getElementById('landing-page');
    const builder = document.getElementById('builder-page');
    const editView = document.getElementById('edit-view');
    const customizeView = document.getElementById('customize-view');
    const canvas = document.getElementById('resume-canvas');
    const nextBtn = document.getElementById('next-step');
    const prevBtn = document.getElementById('prev-step');
    const stepDots = document.querySelectorAll('.step-dot');
    const wizardSteps = document.querySelectorAll('.wizard-step');

    // --- Routing & Tab Logic ---
    const updateVisibility = () => {
        landing.style.display = state.currentPage === 'landing' ? 'block' : 'none';
        builder.style.display = state.currentPage === 'builder' ? 'block' : 'none';
        
        if (state.currentPage === 'builder') {
            editView.style.display = state.activeTab === 'edit' ? 'block' : 'none';
            customizeView.style.display = state.activeTab === 'customize' ? 'block' : 'none';
        }
    };

    const goToBuilder = () => { state.currentPage = 'builder'; updateVisibility(); window.scrollTo(0,0); };
    const goToLanding = () => { state.currentPage = 'landing'; updateVisibility(); };

    document.getElementById('start-building-hero').addEventListener('click', goToBuilder);
    document.getElementById('start-building-main').addEventListener('click', goToBuilder);
    document.getElementById('exit-builder').addEventListener('click', goToLanding);

    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.activeTab = btn.dataset.tab;
            updateVisibility();
        });
    });

    // --- Wizard Navigation ---
    const updateWizard = () => {
        wizardSteps.forEach(step => step.classList.remove('active'));
        document.querySelector(`.wizard-step[data-step="${state.currentStep}"]`).classList.add('active');
        
        stepDots.forEach((dot, idx) => {
            dot.classList.toggle('active', idx + 1 === state.currentStep);
        });

        prevBtn.disabled = state.currentStep === 1;
        const stepNames = ["", "Summary", "Employment", "Education", "Skills", "Download"];
        nextBtn.innerHTML = state.currentStep === 5 ? 'Finish & Download' : `Next: ${stepNames[state.currentStep + 1]} <i class="fas fa-arrow-right"></i>`;
    };

    nextBtn.addEventListener('click', () => {
        if (state.currentStep < 5) {
            state.currentStep++;
            updateWizard();
        } else {
            alert("Resume Complete! Generating PDF simulation...");
        }
    });

    prevBtn.addEventListener('click', () => {
        if (state.currentStep > 1) {
            state.currentStep--;
            updateWizard();
        }
    });

    // --- Repeater Logic (Experience / Education) ---
    const createEntryHTML = (type, id) => {
        const item = document.createElement('div');
        item.className = 'repeater-item';
        item.dataset.id = id;
        item.innerHTML = `
            <i class="fas fa-trash remove-entry" onclick="this.parentElement.remove(); updateDataFromDOM();"></i>
            <div class="form-grid">
                <div class="form-group full"><label>${type === 'exp' ? 'Job Title' : 'Degree'}</label><input type="text" class="in-entry-title" placeholder="e.g. ${type === 'exp' ? 'Project Manager' : 'Bachelor of Science'}"></div>
                <div class="form-group"><label>${type === 'exp' ? 'Employer' : 'School'}</label><input type="text" class="in-entry-org"></div>
                <div class="form-group"><label>Dates</label><input type="text" class="in-entry-dates" placeholder="MM/YYYY - MM/YYYY"></div>
                <div class="form-group full"><label>Description</label><textarea class="in-entry-desc" rows="3"></textarea></div>
            </div>
        `;
        // Attach event listeners to new inputs
        item.querySelectorAll('input, textarea').forEach(el => el.addEventListener('input', updateDataFromDOM));
        return item;
    };

    document.getElementById('add-experience').addEventListener('click', () => {
        document.getElementById('experience-list').appendChild(createEntryHTML('exp', Date.now()));
        updateDataFromDOM();
    });

    document.getElementById('add-education').addEventListener('click', () => {
        document.getElementById('education-list').appendChild(createEntryHTML('edu', Date.now()));
        updateDataFromDOM();
    });

    // --- Data Mapping & Preview Update ---
    const updateDataFromDOM = () => {
        // Personal
        state.data.personal.title = document.getElementById('in-title').value;
        state.data.personal.first = document.getElementById('in-first').value;
        state.data.personal.last = document.getElementById('in-last').value;
        state.data.personal.email = document.getElementById('in-email').value;
        state.data.personal.phone = document.getElementById('in-phone').value;
        state.data.personal.city = document.getElementById('in-city').value;
        state.data.personal.country = document.getElementById('in-country').value;
        
        // Summary
        state.data.summary = document.getElementById('in-summary').value;

        // Experience
        state.data.experience = Array.from(document.querySelectorAll('#experience-list .repeater-item')).map(item => ({
            title: item.querySelector('.in-entry-title').value,
            org: item.querySelector('.in-entry-org').value,
            dates: item.querySelector('.in-entry-dates').value,
            desc: item.querySelector('.in-entry-desc').value
        }));

        // Education
        state.data.education = Array.from(document.querySelectorAll('#education-list .repeater-item')).map(item => ({
            title: item.querySelector('.in-entry-title').value,
            org: item.querySelector('.in-entry-org').value,
            dates: item.querySelector('.in-entry-dates').value,
            desc: item.querySelector('.in-entry-desc').value
        }));

        renderPreview();
    };

    const renderPreview = () => {
        const d = state.data;
        document.getElementById('pv-name').innerText = `${d.personal.first} ${d.personal.last}`.trim() || 'John Doe';
        document.getElementById('pv-title').innerText = d.personal.title || 'Sales Manager';
        document.getElementById('pv-email').innerText = d.personal.email || 'john@doe.com';
        document.getElementById('pv-phone').innerText = d.personal.phone || '+1 234 567 890';
        document.getElementById('pv-location').innerText = `${d.personal.city}${d.personal.city && d.personal.country ? ', ' : ''}${d.personal.country}` || 'New York, USA';
        document.getElementById('pv-summary').innerText = d.summary || 'Enter your professional summary in the edit panel...';

        // Render Experience
        const expList = document.getElementById('pv-experience');
        expList.innerHTML = d.experience.length ? d.experience.map(e => `
            <div>
                <div style="display: flex; justify-content: space-between; font-weight: 700;">
                    <span>${e.title || 'Job Title'} at ${e.org || 'Employer'}</span>
                    <span>${e.dates || 'Dates'}</span>
                </div>
                <p style="font-size: 11px; margin-top: 4px; border-left: 2px solid #eee; padding-left: 10px; color: #444;">${e.desc || ''}</p>
            </div>
        `).join('') : '<p style="font-size: 11px; opacity: 0.5;">Add employment history...</p>';

        // Render Education
        const eduList = document.getElementById('pv-education');
        eduList.innerHTML = d.education.length ? d.education.map(e => `
            <div>
                <div style="display: flex; justify-content: space-between; font-weight: 700;">
                    <span>${e.title || 'Degree'} | ${e.org || 'School'}</span>
                    <span>${e.dates || 'Dates'}</span>
                </div>
            </div>
        `).join('') : '<p style="font-size: 11px; opacity: 0.5;">Add educational background...</p>';

        // Render Skills as simple list for now
        if (d.skills.length) {
            const skillSect = document.createElement('div');
            skillSect.className = 'section';
            skillSect.innerHTML = `<div class="section-title">Skills</div><p style="font-size: 11px;">${d.skills.join(', ')}</p>`;
            // Handle unique skill section placement if needed
        }
    };

    // Attach listeners to base inputs
    document.querySelectorAll('#edit-view input, #edit-view textarea').forEach(el => {
        el.addEventListener('input', updateDataFromDOM);
    });

    // --- Customize Logic ---
    document.querySelectorAll('.tpl-thumb').forEach(thumb => {
        thumb.addEventListener('click', () => {
            document.querySelectorAll('.tpl-thumb').forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
            
            // Remove all tpl classes and add new one
            canvas.classList.remove('tpl-london', 'tpl-sydney', 'tpl-stockholm');
            canvas.classList.add(`tpl-${thumb.dataset.tpl}`);
            
            // Special handling for Sydney sidebar
            if (thumb.dataset.tpl === 'sydney') {
                // We'd ideally swap the whole innerHTML structure if templates are drastically different
                // For this prototype, I'll keep one layout that CSS adapts
            }
        });
    });

    // Colors
    document.querySelectorAll('.color-dot').forEach(dot => {
        dot.addEventListener('click', () => {
            document.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
            dot.classList.add('active');
            document.documentElement.style.setProperty('--primary', dot.style.backgroundColor);
        });
    });

    // --- Skill Tags ---
    const skillInput = document.getElementById('skill-input');
    const skillTags = document.getElementById('skills-tags');

    skillInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && skillInput.value.trim()) {
            const val = skillInput.value.trim();
            state.data.skills.push(val);
            const tag = document.createElement('span');
            tag.style = "background: #F1F5F9; padding: 4px 12px; border-radius: 20px; font-size: 13px; font-weight: 600; cursor: pointer;";
            tag.innerHTML = `${val} <i class="fas fa-times" style="margin-left: 4px; font-size: 10px;"></i>`;
            tag.addEventListener('click', () => {
                state.data.skills = state.data.skills.filter(s => s !== val);
                tag.remove();
                renderPreview();
            });
            skillTags.appendChild(tag);
            skillInput.value = '';
            renderPreview();
        }
    });

    // Initialize
    updateVisibility();
    renderPreview();
});

// Helper for dynamic entry removal
window.updateDataFromDOM = () => { document.dispatchEvent(new Event('DOMContentLoaded')); };
