document.addEventListener('DOMContentLoaded', () => {
    const userIdInput = document.getElementById('userIdInput');
    const loadRoadmapBtn = document.getElementById('loadRoadmapBtn');
    const toggleAllBtn = document.getElementById('toggleAllBtn');
    const roadmapContainer = document.getElementById('roadmapContainer');

    loadRoadmapBtn.addEventListener('click', loadRoadmap);
    toggleAllBtn.addEventListener('click', toggleAllMilestones);

    async function loadRoadmap() {
        const userId = userIdInput.value.trim();
        if (!userId) {
            roadmapContainer.innerHTML = '<p class="message error">Please enter a User ID.</p>';
            return;
        }

        // Construct the path to the user's JSON file
        // Assuming 'users' folder is one level up from 'roadmap_visualizer'
        const jsonFilePath = `../users/${userId}.json`;

        try {
            const response = await fetch(jsonFilePath);
            if (!response.ok) {
                if (response.status === 404) {
                    roadmapContainer.innerHTML = `<p class="message error">Roadmap for User ID "${userId}" not found.</p>`;
                } else {
                    roadmapContainer.innerHTML = `<p class="message error">Error loading roadmap: ${response.statusText}</p>`;
                }
                return;
            }
            const userData = await response.json();
            
            // Assuming the JSON structure is { "user_id": [roadmap_entry1, roadmap_entry2, ...] }
            const roadmaps = userData[userId];

            if (!roadmaps || roadmaps.length === 0) {
                roadmapContainer.innerHTML = `<p class="message">No roadmaps found for User ID "${userId}".</p>`;
                return;
            }

            renderRoadmaps(roadmaps);

        } catch (error) {
            console.error('Error fetching or parsing roadmap:', error);
            roadmapContainer.innerHTML = `<p class="message error">An unexpected error occurred: ${error.message}</p>`;
        }
    }

    function renderRoadmaps(roadmaps) {
        roadmapContainer.innerHTML = ''; // Clear previous content

        roadmaps.forEach((roadmapEntry, index) => {
            const roadmapDetails = roadmapEntry.roadmap_details;
            const context = roadmapEntry._context || 'No context provided.';
            const timestamp = new Date(roadmapEntry.timestamp).toLocaleString();

            const roadmapSection = document.createElement('section');
            roadmapSection.classList.add('roadmap-section');
            roadmapSection.innerHTML = `
                <h2>Roadmap Entry ${index + 1}: ${roadmapDetails.roadmap.career || 'Unknown Career'} <small>(${timestamp})</small></h2>
                <div class="roadmap-section-content">
                    <p><strong>Context:</strong> ${context}</p>
                    <h3>Analysis:</h3>
                    <ul>
                        <li><strong>Career Alignment Score:</strong> ${roadmapDetails.analysis.career_alignment_score || 'N/A'}</li>
                        <li><strong>Personality Strengths:</strong> ${roadmapDetails.analysis.personality_strengths ? roadmapDetails.analysis.personality_strengths.join(', ') : 'N/A'}</li>
                        <li><strong>Potential Challenges:</strong> ${roadmapDetails.analysis.potential_challenges ? roadmapDetails.analysis.potential_challenges.join(', ') : 'N/A'}</li>
                        <li><strong>Learning Style Recommendations:</strong> ${roadmapDetails.analysis.learning_style_recommendations ? roadmapDetails.analysis.learning_style_recommendations.join(', ') : 'N/A'}</li>
                        <li><strong>Psychological Considerations:</strong> ${roadmapDetails.analysis.psychological_considerations || 'N/A'}</li>
                    </ul>
                    <h3>Learning Roadmap:</h3>
                    <p><strong>Total Duration:</strong> ${roadmapDetails.roadmap.total_duration || 'N/A'}</p>
                    <p><strong>Time Commitment:</strong> ${roadmapDetails.roadmap.time_commitment || 'N/A'}</p>
                    <ul class="milestone-list">
                        ${roadmapDetails.roadmap.phases ? roadmapDetails.roadmap.phases.map(phase => `
                            <li>
                                <h3>${phase.phase} (${phase.duration})</h3>
                                <div class="milestone-details">
                                    <p><strong>Focus:</strong> ${phase.focus}</p>
                                    <ul class="milestone-list">
                                        ${phase.milestones ? phase.milestones.map(milestone => `
                                            <li class="milestone-item">
                                                <h3>${milestone.milestone} (${milestone.duration})</h3>
                                                <div class="milestone-details">
                                                    <p><strong>Difficulty:</strong> ${milestone.difficulty}</p>
                                                    <p><strong>Time per Week:</strong> ${milestone.time_per_week}</p>
                                                    <p><strong>Practical Project:</strong> ${milestone.practical_project}</p>
                                                    <p><strong>Success Criteria:</strong> ${milestone.success_criteria ? milestone.success_criteria.join(', ') : 'N/A'}</p>
                                                    <h4>Sub-Milestones:</h4>
                                                    <ul class="sub-milestone-list">
                                                        ${milestone.sub_milestones ? milestone.sub_milestones.map(sub => `
                                                            <li class="sub-milestone-item">
                                                                <strong>${sub.topic}</strong> (${sub.duration})
                                                                <ul>
                                                                    <li>Resources: ${sub.resources ? sub.resources.join(', ') : 'N/A'}</li>
                                                                    <li>Assessment: ${sub.assessment || 'N/A'}</li>
                                                                </ul>
                                                            </li>
                                                        `).join('') : '<p>No sub-milestones.</p>'}
                                                    </ul>
                                                </div>
                                            </li>
                                        `).join('') : '<p>No milestones.</p>'}
                                    </ul>
                                </div>
                            </li>
                        `).join('') : '<p>No phases defined.</p>'}
                    </ul>
                    <h3>Personalized Recommendations:</h3>
                    <ul>
                        <li><strong>Study Schedule:</strong> ${roadmapDetails.personalized_recommendations.study_schedule || 'N/A'}</li>
                        <li><strong>Resource Preferences:</strong> ${roadmapDetails.personalized_recommendations.resource_preferences ? roadmapDetails.personalized_recommendations.resource_preferences.join(', ') : 'N/A'}</li>
                        <li><strong>Motivation Strategies:</strong> ${roadmapDetails.personalized_recommendations.motivation_strategies ? roadmapDetails.personalized_recommendations.motivation_strategies.join(', ') : 'N/A'}</li>
                        <li><strong>Potential Obstacles:</strong> ${roadmapDetails.personalized_recommendations.potential_obstacles ? roadmapDetails.personalized_recommendations.potential_obstacles.join(', ') : 'N/A'}</li>
                        <li><strong>Networking Advice:</strong> ${roadmapDetails.personalized_recommendations.networking_advice ? roadmapDetails.personalized_recommendations.networking_advice.join(', ') : 'N/A'}</li>
                        <li><strong>Alternative Paths:</strong> ${roadmapDetails.personalized_recommendations.alternative_paths ? roadmapDetails.personalized_recommendations.alternative_paths.join(', ') : 'N/A'}</li>
                    </ul>
                    <h3>Success Metrics:</h3>
                    <ul>
                        <li><strong>Quarterly Checkpoints:</strong> ${roadmapDetails.success_metrics.quarterly_checkpoints ? roadmapDetails.success_metrics.quarterly_checkpoints.join(', ') : 'N/A'}</li>
                        <li><strong>Skill Assessments:</strong> ${roadmapDetails.success_metrics.skill_assessments ? roadmapDetails.success_metrics.skill_assessments.join(', ') : 'N/A'}</li>
                        <li><strong>Portfolio Requirements:</strong> ${roadmapDetails.success_metrics.portfolio_requirements ? roadmapDetails.success_metrics.portfolio_requirements.join(', ') : 'N/A'}</li>
                        <li><strong>Industry Benchmarks:</strong> ${roadmapDetails.success_metrics.industry_benchmarks ? roadmapDetails.success_metrics.industry_benchmarks.join(', ') : 'N/A'}</li>
                    </ul>
                </div>
            `;
            roadmapContainer.appendChild(roadmapSection);
        });

        addToggleListeners();
    }

    function addToggleListeners() {
        document.querySelectorAll('.roadmap-section h2').forEach(header => {
            header.addEventListener('click', () => {
                header.closest('.roadmap-section').classList.toggle('collapsed');
            });
        });

        document.querySelectorAll('.milestone-item h3').forEach(header => {
            header.addEventListener('click', (event) => {
                event.stopPropagation(); // Prevent section from collapsing
                header.closest('.milestone-item').classList.toggle('collapsed');
            });
        });
    }

    function toggleAllMilestones() {
        const allSections = document.querySelectorAll('.roadmap-section');
        const allMilestones = document.querySelectorAll('.milestone-item');
        
        // Check if all are collapsed or all are expanded
        const allCollapsed = Array.from(allSections).every(section => section.classList.contains('collapsed')) &&
                             Array.from(allMilestones).every(milestone => milestone.classList.contains('collapsed'));

        allSections.forEach(section => {
            if (allCollapsed) {
                section.classList.remove('collapsed');
            } else {
                section.classList.add('collapsed');
            }
        });
        allMilestones.forEach(milestone => {
            if (allCollapsed) {
                milestone.classList.remove('collapsed');
            } else {
                milestone.classList.add('collapsed');
            }
        });
    }
});