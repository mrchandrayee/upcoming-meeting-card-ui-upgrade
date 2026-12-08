(() => {
  const dates = [
    { day: 8, weekday: "Mon" },
    { day: 9, weekday: "Tue" },
    { day: 10, weekday: "Wed" },
    { day: 11, weekday: "Thu" },
    { day: 12, weekday: "Fri" },
    { day: 13, weekday: "Sat" }
  ];
  const meetings = {
    8: { title: "Team Sync", time: "09:00 AM", description: "Weekly team check-in and priorities.", next: "Next meeting at 09:00 AM" },
    9: { title: "Design Review", time: "11:00 AM", description: "Review the latest design updates.", next: "Next meeting at 11:00 AM" },
    10: { title: "Sprint Planning", time: "02:00 PM", description: "Plan tasks and sprint milestones.", next: "Next meeting at 02:00 PM" },
    11: { title: "Project Discussion", time: "10:30 AM", description: "Team meeting to discuss project updates and next steps.", next: "Next meeting at 10:30 AM" },
    12: { title: "Client Catch-up", time: "01:00 PM", description: "Discuss client feedback and action items.", next: "Next meeting at 01:00 PM" },
    13: { title: "Weekly Wrap-up", time: "04:00 PM", description: "Review progress and prepare next week.", next: "Next meeting at 04:00 PM" }
  };

  const basicDates = document.getElementById("basicDates");
  const premiumDates = document.getElementById("premiumDates");
  const status = document.getElementById("actionStatus");
  let selectedDay = 11;
  let month = "September";

  function buildDateButtons(container, className, onSelect) {
    container.innerHTML = "";
    dates.forEach(date => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = className;
      button.dataset.day = String(date.day);
      button.innerHTML = `<strong>${date.day}</strong><span>${date.weekday}</span>`;
      button.addEventListener("click", () => onSelect(date.day));
      container.append(button);
    });
  }

  function update() {
    const meeting = meetings[selectedDay];
    const weekday = dates.find(d => d.day === selectedDay).weekday;
    const dateLabel = `${weekday}, ${selectedDay} ${month.slice(0,3)}`;
    basicDates.querySelectorAll("button").forEach(b => b.classList.toggle("active", Number(b.dataset.day) === selectedDay));
    premiumDates.querySelectorAll("button").forEach(b => b.classList.toggle("active", Number(b.dataset.day) === selectedDay));
    document.getElementById("basicDateLabel").textContent = dateLabel;
    document.getElementById("premiumDateLabel").textContent = `${dateLabel} 2025`;
    document.getElementById("basicNext").textContent = meeting.next;
    document.getElementById("meetingTime").textContent = meeting.time;
    document.getElementById("meetingTitle").textContent = meeting.title;
    document.getElementById("meetingDescription").textContent = meeting.description;
    document.getElementById("premiumNext").textContent = selectedDay === 11 ? "Next meeting in 15m" : `Next meeting at ${meeting.time}`;
    status.textContent = "";
  }

  buildDateButtons(basicDates, "date-button", day => { selectedDay = day; update(); });
  buildDateButtons(premiumDates, "premium-date", day => { selectedDay = day; update(); });

  function changeMonth(value) {
    month = value;
    selectedDay = 11;
    update();
  }
  document.getElementById("basicMonth").addEventListener("change", e => {
    document.getElementById("premiumMonth").value = e.target.value;
    changeMonth(e.target.value);
  });
  document.getElementById("premiumMonth").addEventListener("change", e => {
    document.getElementById("basicMonth").value = e.target.value;
    changeMonth(e.target.value);
  });

  document.getElementById("joinButton").addEventListener("click", () => {
    status.textContent = `Ready to join: ${meetings[selectedDay].title}`;
  });
  const viewAll = () => { status.textContent = "Showing all 3 upcoming meetings"; };
  document.getElementById("viewAll").addEventListener("click", viewAll);
  document.getElementById("basicView").addEventListener("click", viewAll);

  update();
})();