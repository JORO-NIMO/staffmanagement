// Main JavaScript for Staff Management System

$(document).ready(function() {
    // Initialize tooltips
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Initialize popovers
    var popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
    var popoverList = popoverTriggerList.map(function (popoverTriggerEl) {
        return new bootstrap.Popover(popoverTriggerEl);
    });

    // Auto-hide alerts after 5 seconds
    setTimeout(function() {
        $('.alert').fadeOut('slow');
    }, 5000);

    // Form validation
    $('form').on('submit', function(e) {
        var requiredFields = $(this).find('[required]');
        var isValid = true;

        requiredFields.each(function() {
            if (!$(this).val()) {
                $(this).addClass('is-invalid');
                isValid = false;
            } else {
                $(this).removeClass('is-invalid');
            }
        });

        if (!isValid) {
            e.preventDefault();
            showNotification('Please fill in all required fields.', 'error');
        }
    });

    // Remove validation classes on input
    $('input, select, textarea').on('input change', function() {
        $(this).removeClass('is-invalid');
    });

    // Real-time clock
    function updateClock() {
        var now = new Date();
        var timeString = now.toLocaleTimeString();
        $('.clock-display').text(timeString);
    }
    
    if ($('.clock-display').length) {
        setInterval(updateClock, 1000);
        updateClock();
    }

    // Attendance check-in/out functionality
    $('.check-in-btn').on('click', function(e) {
        e.preventDefault();
        var method = $(this).data('method');
        
        $.post('/attendance/check-in', {
            method: method
        })
        .done(function(response) {
            showNotification('Check-in successful!', 'success');
            setTimeout(function() {
                window.location.reload();
            }, 1500);
        })
        .fail(function(xhr) {
            showNotification('Check-in failed. Please try again.', 'error');
        });
    });

    $('.check-out-btn').on('click', function(e) {
        e.preventDefault();
        
        $.post('/attendance/check-out')
        .done(function(response) {
            showNotification('Check-out successful!', 'success');
            setTimeout(function() {
                window.location.reload();
            }, 1500);
        })
        .fail(function(xhr) {
            showNotification('Check-out failed. Please try again.', 'error');
        });
    });

    // Face recognition functionality
    $('.face-register-btn').on('click', function(e) {
        e.preventDefault();
        showNotification('Face registration feature will be implemented with camera integration.', 'info');
    });

    $('.face-verify-btn').on('click', function(e) {
        e.preventDefault();
        showNotification('Face verification feature will be implemented with camera integration.', 'info');
    });

    // Performance report filters
    $('.report-filter').on('change', function() {
        var month = $('#month-filter').val();
        var year = $('#year-filter').val();
        
        if (month && year) {
            window.location.href = '/reports/performance?month=' + month + '&year=' + year;
        }
    });

    // Salary calculation
    $('.calculate-salary-btn').on('click', function(e) {
        e.preventDefault();
        var month = $(this).data('month');
        var year = $(this).data('year');
        
        $.get('/salary/calculate', {
            month: month,
            year: year
        })
        .done(function(response) {
            showNotification('Salaries calculated successfully!', 'success');
            setTimeout(function() {
                window.location.reload();
            }, 1500);
        })
        .fail(function(xhr) {
            showNotification('Salary calculation failed. Please try again.', 'error');
        });
    });

    // Notification sending
    $('.send-notification-btn').on('click', function(e) {
        e.preventDefault();
        var userId = $('#user-select').val();
        var title = $('#notification-title').val();
        var message = $('#notification-message').val();
        var type = $('#notification-type').val();
        
        if (!userId || !title || !message) {
            showNotification('Please fill in all notification fields.', 'error');
            return;
        }
        
        $.post('/notifications/send', {
            user_id: userId,
            title: title,
            message: message,
            type: type
        })
        .done(function(response) {
            showNotification('Notification sent successfully!', 'success');
            $('#notification-form')[0].reset();
        })
        .fail(function(xhr) {
            showNotification('Failed to send notification. Please try again.', 'error');
        });
    });

    // Procurement request
    $('.procurement-form').on('submit', function(e) {
        e.preventDefault();
        
        var formData = $(this).serialize();
        
        $.post('/procurement/create', formData)
        .done(function(response) {
            showNotification('Procurement request created successfully!', 'success');
            setTimeout(function() {
                window.location.href = '/procurement';
            }, 1500);
        })
        .fail(function(xhr) {
            showNotification('Failed to create procurement request. Please try again.', 'error');
        });
    });

    // Auto-calculate total amount in procurement form
    $('#quantity, #unit-price').on('input', function() {
        var quantity = parseFloat($('#quantity').val()) || 0;
        var unitPrice = parseFloat($('#unit-price').val()) || 0;
        var total = quantity * unitPrice;
        $('#total-amount').val(total.toFixed(2));
    });

    // Export functionality
    $('.export-btn').on('click', function(e) {
        e.preventDefault();
        var format = $(this).data('format');
        var reportType = $(this).data('report');
        
        window.location.href = '/reports/export/' + reportType + '?format=' + format;
    });

    // Print functionality
    $('.print-btn').on('click', function(e) {
        e.preventDefault();
        window.print();
    });

    // Search functionality
    $('.search-input').on('keyup', function() {
        var searchTerm = $(this).val().toLowerCase();
        var tableId = $(this).data('table');
        
        $('#' + tableId + ' tbody tr').each(function() {
            var text = $(this).text().toLowerCase();
            if (text.indexOf(searchTerm) > -1) {
                $(this).show();
            } else {
                $(this).hide();
            }
        });
    });

    // Sort functionality
    $('.sortable').on('click', function() {
        var table = $(this).closest('table');
        var column = $(this).index();
        var rows = table.find('tbody tr').toArray();
        var ascending = $(this).hasClass('asc');
        
        rows.sort(function(a, b) {
            var aVal = $(a).find('td').eq(column).text();
            var bVal = $(b).find('td').eq(column).text();
            
            if (ascending) {
                return aVal.localeCompare(bVal);
            } else {
                return bVal.localeCompare(aVal);
            }
        });
        
        table.find('tbody').empty().append(rows);
        $(this).toggleClass('asc');
    });

    // Chart initialization (if Chart.js is available)
    if (typeof Chart !== 'undefined') {
        initializeCharts();
    }

    // Real-time updates
    if ($('.realtime-updates').length) {
        setInterval(function() {
            updateRealTimeData();
        }, 30000); // Update every 30 seconds
    }
});

// Utility functions
function showNotification(message, type) {
    var alertClass = 'alert-' + (type === 'error' ? 'danger' : type);
    var icon = type === 'success' ? 'check-circle' : 
               type === 'error' ? 'exclamation-triangle' : 
               type === 'warning' ? 'exclamation-triangle' : 'info-circle';
    
    var alertHtml = `
        <div class="alert ${alertClass} alert-dismissible fade show" role="alert">
            <i class="fas fa-${icon} me-2"></i>
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
    
    $('.notifications-container').append(alertHtml);
    
    // Auto-remove after 5 seconds
    setTimeout(function() {
        $('.notifications-container .alert').first().fadeOut('slow', function() {
            $(this).remove();
        });
    }, 5000);
}

function initializeCharts() {
    // Attendance Chart
    var attendanceCtx = document.getElementById('attendanceChart');
    if (attendanceCtx) {
        new Chart(attendanceCtx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
                datasets: [{
                    label: 'Present',
                    data: [85, 88, 92, 87, 90],
                    borderColor: '#28a745',
                    backgroundColor: 'rgba(40, 167, 69, 0.1)',
                    tension: 0.4
                }, {
                    label: 'Absent',
                    data: [15, 12, 8, 13, 10],
                    borderColor: '#dc3545',
                    backgroundColor: 'rgba(220, 53, 69, 0.1)',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    title: {
                        display: true,
                        text: 'Weekly Attendance'
                    }
                }
            }
        });
    }

    // Performance Chart
    var performanceCtx = document.getElementById('performanceChart');
    if (performanceCtx) {
        new Chart(performanceCtx, {
            type: 'bar',
            data: {
                labels: ['Teacher 1', 'Teacher 2', 'Teacher 3', 'Teacher 4', 'Teacher 5'],
                datasets: [{
                    label: 'Performance Score',
                    data: [8.5, 7.2, 9.1, 6.8, 8.9],
                    backgroundColor: [
                        'rgba(40, 167, 69, 0.8)',
                        'rgba(255, 193, 7, 0.8)',
                        'rgba(40, 167, 69, 0.8)',
                        'rgba(220, 53, 69, 0.8)',
                        'rgba(40, 167, 69, 0.8)'
                    ]
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    title: {
                        display: true,
                        text: 'Teacher Performance Scores'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 10
                    }
                }
            }
        });
    }
}

function updateRealTimeData() {
    // Update attendance data
    $.get('/api/attendance/today', function(data) {
        // Update attendance display
        $('#today-attendance-count').text(data.length);
        
        var presentCount = data.filter(function(item) {
            return item.status === 'present';
        }).length;
        
        $('#present-count').text(presentCount);
        $('#absent-count').text(data.length - presentCount);
    });
}

// Face recognition simulation
function simulateFaceRecognition() {
    return new Promise(function(resolve, reject) {
        setTimeout(function() {
            // Simulate 90% success rate
            if (Math.random() > 0.1) {
                resolve({
                    success: true,
                    confidence: 0.85 + Math.random() * 0.1
                });
            } else {
                reject(new Error('Face not recognized'));
            }
        }, 2000);
    });
}

// Fingerprint simulation
function simulateFingerprintScan() {
    return new Promise(function(resolve, reject) {
        setTimeout(function() {
            // Simulate 95% success rate
            if (Math.random() > 0.05) {
                resolve({
                    success: true,
                    confidence: 0.9 + Math.random() * 0.08
                });
            } else {
                reject(new Error('Fingerprint not recognized'));
            }
        }, 1500);
    });
}

// Export functions
function exportToExcel(data, filename) {
    var ws = XLSX.utils.json_to_sheet(data);
    var wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
    XLSX.writeFile(wb, filename + ".xlsx");
}

function exportToPDF(data, filename) {
    var doc = new jsPDF();
    
    // Add title
    doc.setFontSize(16);
    doc.text('Staff Management Report', 20, 20);
    
    // Add data
    doc.setFontSize(12);
    var y = 40;
    data.forEach(function(item) {
        doc.text(JSON.stringify(item), 20, y);
        y += 10;
    });
    
    doc.save(filename + '.pdf');
}

// Date utilities
function formatDate(date) {
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function formatTime(date) {
    return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Validation utilities
function validateEmail(email) {
    var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    var re = /^[\+]?[1-9][\d]{0,15}$/;
    return re.test(phone);
}

// Performance monitoring
function trackPerformance(action, duration) {
    console.log('Performance: ' + action + ' took ' + duration + 'ms');
    // Send to analytics service if available
}

// Error handling
window.addEventListener('error', function(e) {
    console.error('Global error:', e.error);
    showNotification('An error occurred. Please refresh the page.', 'error');
});

// Service Worker registration for offline functionality
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js')
        .then(function(registration) {
            console.log('ServiceWorker registration successful');
        })
        .catch(function(err) {
            console.log('ServiceWorker registration failed');
        });
} 