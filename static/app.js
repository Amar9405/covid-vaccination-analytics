const pageLoader = document.getElementById('pageLoader');

function hideLoader() {
    if (pageLoader) {
        pageLoader.classList.add('page-loader-hidden');
    }
}

function createChart(context, chartType, labels, data, label, background) {
    // Determine font sizes based on screen width
    const isMobile = window.innerWidth < 640;
    const isTablet = window.innerWidth < 1024;
    
    const baseFontSize = isMobile ? 10 : isTablet ? 11 : 12;
    const titleFontSize = isMobile ? 12 : isTablet ? 13 : 14;
    
    return new Chart(context, {
        type: chartType,
        data: {
            labels,
            datasets: [{
                label,
                data,
                backgroundColor: background,
                borderWidth: 0,
                borderRadius: 8,
                hoverOffset: 8,
                maxBarThickness: isMobile ? 25 : 40
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { 
                    display: chartType === 'pie' || chartType === 'doughnut',
                    labels: { 
                        font: { size: baseFontSize },
                        padding: isMobile ? 10 : 15,
                        boxWidth: isMobile ? 12 : 15
                    }
                },
                tooltip: { 
                    mode: 'index', 
                    intersect: false,
                    titleFont: { size: baseFontSize },
                    bodyFont: { size: baseFontSize },
                    padding: isMobile ? 8 : 12
                }
            },
            scales: chartType === 'pie' || chartType === 'doughnut' ? {} : {
                x: { 
                    grid: { display: false },
                    ticks: { 
                        color: '#4b5563',
                        font: { size: baseFontSize },
                        maxRotation: isMobile ? 45 : 0,
                        minRotation: isMobile ? 45 : 0
                    }
                },
                y: { 
                    grid: { color: 'rgba(148,163,184,0.18)' },
                    ticks: { 
                        color: '#4b5563',
                        beginAtZero: true,
                        font: { size: baseFontSize }
                    }
                }
            }
        }
    });
}

function buildDashboardChart(dashboardData, selectedView, chartCanvas) {
    if (!chartCanvas) return null;

    const firstStateLabels = dashboardData.firstDose.map(item => item.State);
    const firstStateValues = dashboardData.firstDose.map(item => item.First_Dose_Administered);
    const secondStateLabels = dashboardData.secondDose.map(item => item.State);
    const secondStateValues = dashboardData.secondDose.map(item => item.Second_Dose_Administered);
    const genderLabels = Object.keys(dashboardData.gender);
    const genderValues = Object.values(dashboardData.gender);
    const background = selectedView === 'gender'
        ? ['#2563eb', '#16a34a', '#f97316']
        : ['#3b82f6', '#60a5fa', '#93c5fd', '#bfdbfe', '#dbeafe', '#93c5fd', '#bfdbfe', '#60a5fa', '#2563eb', '#1d4ed8'];

    if (window.activeChart) {
        window.activeChart.destroy();
    }

    if (selectedView === 'first') {
        return createChart(chartCanvas, 'bar', firstStateLabels, firstStateValues, 'First Dose', background);
    }

    if (selectedView === 'second') {
        return createChart(chartCanvas, 'bar', secondStateLabels, secondStateValues, 'Second Dose', background);
    }

    return createChart(chartCanvas, 'pie', genderLabels, genderValues, 'Gender Distribution', background);
}

function renderInsightList(listId, data, keyName, valueName) {
    const container = document.getElementById(listId);
    if (!container) return;
    container.innerHTML = data.map(item => `
        <li class="insight-item">
            <strong>${item.State}</strong>
            <span>${item[valueName].toLocaleString()}</span>
        </li>`).join('');
}

function renderStateTable(tableBodyId, data) {
    const tableBody = document.getElementById(tableBodyId);
    if (!tableBody) return;
    tableBody.innerHTML = data.map(row => `
        <tr>
            <td>${row.State}</td>
            <td>${row.Total_Doses_Administered.toLocaleString()}</td>
            <td>${row.First_Dose_Administered.toLocaleString()}</td>
            <td>${row.Second_Dose_Administered.toLocaleString()}</td>
            <td>${row.Male_Doses_Administered.toLocaleString()}</td>
            <td>${row.Female_Doses_Administered.toLocaleString()}</td>
        </tr>`).join('');
}

function filterTableRows(tableData, searchValue, sortKey, sortDirection) {
    const filtered = tableData.filter((row) => row.State.toLowerCase().includes(searchValue));
    filtered.sort((a, b) => {
        const aValue = a[sortKey];
        const bValue = b[sortKey];
        if (typeof aValue === 'string') {
            return sortDirection === 'asc'
                ? aValue.localeCompare(bValue)
                : bValue.localeCompare(aValue);
        }
        return sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
    });
    return filtered;
}

function downloadCsv(filename, tableData) {
    const headers = ['State', 'Total Doses', 'First Dose', 'Second Dose', 'Male', 'Female'];
    const csvRows = [headers.join(',')].concat(
        tableData.map(row => [
            row.State,
            row.Total_Doses_Administered,
            row.First_Dose_Administered,
            row.Second_Dose_Administered,
            row.Male_Doses_Administered,
            row.Female_Doses_Administered
        ].join(','))
    );
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function setupTableInteractions(tableData, tableBodyId, searchInputId, downloadButtonId, sortButtonsSelector) {
    const searchInput = document.getElementById(searchInputId);
    const downloadButton = document.getElementById(downloadButtonId);
    let activeKey = 'Total_Doses_Administered';
    let direction = 'desc';
    const currentSearch = { value: '' };

    const render = () => {
        const filtered = filterTableRows(tableData, currentSearch.value, activeKey, direction);
        renderStateTable(tableBodyId, filtered);
    };

    if (searchInput) {
        searchInput.addEventListener('input', (event) => {
            currentSearch.value = event.target.value.toLowerCase();
            render();
        });
    }

    if (downloadButton) {
        downloadButton.addEventListener('click', () => {
            const filtered = filterTableRows(tableData, currentSearch.value, activeKey, direction);
            downloadCsv('covid_state_summary.csv', filtered);
        });
    }

    document.querySelectorAll(sortButtonsSelector).forEach((button) => {
        button.addEventListener('click', () => {
            const key = button.dataset.sortKey;
            if (activeKey === key) {
                direction = direction === 'asc' ? 'desc' : 'asc';
            } else {
                activeKey = key;
                direction = 'desc';
            }
            document.querySelectorAll(sortButtonsSelector).forEach((btn) => btn.classList.remove('sort-active'));
            button.classList.add('sort-active');
            render();
        });
    });

    render();
}

function initDashboard() {
    hideLoader();
    const chartCanvas = document.getElementById('mainChart');
    const viewSelect = document.getElementById('dataView');
    const caption = document.getElementById('chartCaption');
    const dashboardJson = document.getElementById('dashboardData');

    if (dashboardJson && chartCanvas && viewSelect) {
        const dashboardData = JSON.parse(dashboardJson.textContent);
        const chart = buildDashboardChart(dashboardData, viewSelect.value, chartCanvas);
        window.activeChart = chart;
        caption.textContent = viewSelect.options[viewSelect.selectedIndex].text;

        viewSelect.addEventListener('change', (event) => {
            window.activeChart = buildDashboardChart(dashboardData, event.target.value, chartCanvas);
            caption.textContent = event.target.options[event.target.selectedIndex].text;
        });

        renderInsightList('topStatesList', dashboardData.topStates, 'State', 'Total_Doses_Administered');
        renderInsightList('lowStatesList', dashboardData.lowStates, 'State', 'Total_Doses_Administered');
        renderStateTable('dashboardTableBody', dashboardData.tableRows);
        setupTableInteractions(dashboardData.tableRows, 'dashboardTableBody', 'stateFilter', 'downloadCsvButton', '.sortable');
    }

    const pageTable = document.getElementById('detailTableBody');
    const pageDataJson = document.getElementById('pageTableData');
    if (pageDataJson && pageTable) {
        const tableData = JSON.parse(pageDataJson.textContent);
        renderStateTable('detailTableBody', tableData);
        setupTableInteractions(tableData, 'detailTableBody', 'pageSearch', 'pageDownload', '.sortable');
    }
}

window.addEventListener('DOMContentLoaded', initDashboard);
window.addEventListener('load', () => setTimeout(hideLoader, 250));

// Redraw chart on window resize for responsive behavior
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        if (window.activeChart) {
            window.activeChart.resize();
        }
    }, 250);
});
