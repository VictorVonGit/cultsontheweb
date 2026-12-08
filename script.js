document.querySelectorAll(".git-btn").forEach(button => {
    button.addEventListener("mouseenter", () => {
        button._anim = button.animate(
            [
                { transform: "scale(1.07)" },
                { transform: "scale(1)" }
            ],
            {
                duration: 750,
                iterations: Infinity,
                direction: "alternate",
                easing: "ease-in-out"
            }
        );
    });

    button.addEventListener("mouseleave", () => {
        if (button._anim) {
            button._anim.cancel();
        }
    });

    button.addEventListener("click", () => {
        button.animate(
            [
                { transform: "scale(1)" },
                { transform: "scale(.93)" },
                { transform: "scale(1.08)" },
                { transform: "scale(1)" }
            ],
            {
                duration: 450,
                easing: "cubic-bezier(.2,.9,.3,1.3)"
            }
        );
    });
});

function showPage(pageNum, updateHash = true) {
    const target = ["1", "2", "3"].includes(String(pageNum)) ? String(pageNum) : "1";

    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    document.getElementById("page-" + target).classList.add("active");

    document.querySelectorAll(".nav-pill").forEach(pill => {
        pill.classList.toggle("active", pill.dataset.page === target);
    });

    if (updateHash) {
        history.replaceState(null, "", "#page-" + target);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-page]").forEach(btn => {
    btn.addEventListener("click", () => showPage(btn.dataset.page));
});

window.addEventListener("hashchange", () => {
    const num = window.location.hash.replace("#page-", "");
    if (["1", "2", "3"].includes(num)) showPage(num, false);
});

const strategies = {
    "1": {
        title: "1. Separate from previous social core",
        tags: ["Recruit & Retain"],
        howItWorks: "Groups flood newcomers with instant warmth ('love bombing') while packing their calendar with mandatory meetings so outside friendships wither.",
        youngAdultLook: "EX: Being told your college roommates, longtime friends, or parents are 'toxic' and 'holding back your growth potential'.",
        redFlag: "You no longer have anyone outside the group you feel safe confiding in."
    },
    "2": {
        title: "2. Extraction (Ask for something for the 'benefit of the cult')",
        tags: ["Extraction"],
        howItWorks: "Members are pressured donate or provide payment, unpaid labor, or new recruits; all framed as noble sacrifices towards 'the mission'.",
        youngAdultLook: "EX: Buying starter courses, working unpaid 60-hour 'internship' weeks marketed as 'community service', or paying escalating fees for 'level-up/promotion' seminars.",
        redFlag: "Financial or labor 'sacrifices' end up flowing upward while promised rewards remain out of reach."
    },
    "3": {
        title: "3. Member Obligations (Exploitative / Extreme Control)",
        tags: ["Exploitative / Extreme Control"],
        howItWorks: "Leaders assign required tasks or favors that are  not mutually beneficial and train obedience whilst eroding boundaries.",
        youngAdultLook: "EX: Late-night personal errands for leaders or pressuring peers into unsafe or dishonest behavior.",
        redFlag: "Saying 'no' to an unfair favor is treated as disloyalty."
    },
    "4": {
        title: "4. Nonsensical Initiation / Tradition",
        tags: ["Conditioning", "Sunk-Cost Loyalty"],
        howItWorks: "Strange Rituals, exams, tests, or arbitrary rules erode recruits' critical thinking and rationalize their suffering as grit.",
        youngAdultLook: "EX: Hazing-like activity, strict dress or speech codes (organizational-level law), or endurance retreats where exhaustion is pitched as spiritual clarity.",
        redFlag: "Rules make zero sense outside the group, yet questioning them is forbidden (MAJOR RED FLAG)."
    },
    "5": {
        title: "5. Implant 'Societal Superiority' over the populous",
        tags: ["Insularity", "Shared Enemy"],
        howItWorks: "Combines convincing members they are an awakened elite with a 'Shared Enemy' (framing outsiders, critics, and media as threats).",
        youngAdultLook: "EX: Calling non-members 'sheep' or 'asleep' while dismissing any negative evidence or concerned friend's opinion as somehow a part of a coordinated attack.",
        redFlag: "All outside information is automatically labeled 'hate' and 'against the truth'."
    },
    "6": {
        title: "6. Hard to leave",
        tags: ["Exit Barriers"],
        howItWorks: "Groups lock members in through organized shunning, financial dependency, blackmail, and planted fears of life outside of this 'amazing' social circle.",
        youngAdultLook: "EX: Being warned you will fail or lose every friend you have made (plays on human's inert yern for connection).",
        redFlag: "There is no standardized regular way to resign and leave while staying friends with members."
    }
};

const strategyOutput = document.getElementById("strategy-output");

function renderStrategy(id) {
    const s = strategies[id];
    const tagsHtml = s.tags.map(t => `<span class="sub-tag">${t}</span>`).join("");
    strategyOutput.innerHTML = `
                <div class="output-title">${s.title}</div>
                <div>${tagsHtml}</div>
                <div class="detail-block">
                    <span class="detail-label">How It Works</span>
                    ${s.howItWorks}
                </div>
                <div class="detail-block">
                    <span class="detail-label">Impact on Youth</span>
                    ${s.youngAdultLook}
                </div>
                <div class="detail-block">
                    <span class="detail-label">Red Flag Check</span>
                    ${s.redFlag}
                </div>
            `;
}

document.querySelectorAll("#strategy-cards .query-card").forEach(card => {
    card.addEventListener("click", () => {
        document.querySelectorAll("#strategy-cards .query-card").forEach(c => c.classList.remove("active"));
        card.classList.add("active");
        renderStrategy(card.dataset.strat);
    });
});

const quizQuestions = [
    {
        prompt: "1/3: Requiring a member to cut off their non-Scientologist parents ('Disconnection') is an example of:",
        options: [
            "Separate from previous social core",
            "Nonsensical initiation / tradition",
            "Extraction"
        ],
        answer: 0,
        explain: "Disconnection severs outside family ties so the member's entire support network exists inside the group."
    },
    {
        prompt: "2/3: Calling insiders enlightened 'Thetans' while labeling critics 'Suppressive Persons (SPs)' builds:",
        options: [
            "Member Obligations",
            "Societal Superiority (Insularity & Shared Enemy)",
            "Hard to leave"
        ],
        answer: 1,
        explain: "Viewing members as superior ('Thetans' vs. 'Wogs') creates Insularity, while targeting 'SPs' unites the group against a Shared Enemy."
    },
    {
        prompt: "3/3: Charging escalating thousands of dollars for mandatory auditing sessions and courses is:",
        options: [
            "Hard to leave",
            "Nonsensical initiation / tradition",
            "Extraction"
        ],
        answer: 2,
        explain: "Extraction drains members' financial resources under the promise of moving up 'The Bridge to Total Freedom.'"
    }
];

let qIndex = 0;
let qScore = 0;
let answered = false;
const quizBox = document.getElementById("quiz-box");

function renderQuiz() {
    answered = false;
    if (qIndex >= quizQuestions.length) {
        quizBox.innerHTML = `
                    <div class="output-title">Spot-Check Complete: ${qScore} / ${quizQuestions.length} Correct</div>
                    <div class="detail-block">
                        You matched Scientology's practices directly to the recruit-and-retain strategies.
                    </div>
                    <div class="button-container" style="justify-content:flex-start;margin-top:12px;">
                        <button class="git-btn" id="quiz-reset">Try Again</button>
                    </div>
                `;
        document.getElementById("quiz-reset").addEventListener("click", () => {
            qIndex = 0;
            qScore = 0;
            renderQuiz();
        });
        return;
    }

    const q = quizQuestions[qIndex];
    quizBox.innerHTML = `
                <div class="output-title">${q.prompt}</div>
                <div class="quiz-choices" id="quiz-opts"></div>
                <div id="quiz-fb"></div>
            `;

    const optsDiv = document.getElementById("quiz-opts");
    const fbDiv = document.getElementById("quiz-fb");

    q.options.forEach((optText, idx) => {
        const btn = document.createElement("button");
        btn.className = "quiz-opt";
        btn.textContent = optText;
        btn.addEventListener("click", () => {
            if (answered) return;
            answered = true;

            const isRight = idx === q.answer;
            if (isRight) qScore++;

            btn.classList.add(isRight ? "correct" : "wrong");
            if (!isRight) {
                optsDiv.children[q.answer].classList.add("correct");
            }

            fbDiv.innerHTML = `
                        <div class="quiz-feedback">
                            <strong>${isRight ? "Spot on!" : "Not quite."}</strong> ${q.explain}
                        </div>
                        <div class="button-container" style="justify-content:flex-start;margin-top:10px;">
                            <button class="git-btn" id="next-q-btn">
                                ${qIndex + 1 < quizQuestions.length ? "Next Question →" : "See Score"}
                            </button>
                        </div>
                    `;
            document.getElementById("next-q-btn").addEventListener("click", () => {
                qIndex++;
                renderQuiz();
            });
        });
        optsDiv.appendChild(btn);
    });
}

/* Initialize */
renderStrategy("1");
renderQuiz();
const initialHash = window.location.hash.replace("#page-", "");
if (["1", "2", "3"].includes(initialHash)) {
    showPage(initialHash, false);
}