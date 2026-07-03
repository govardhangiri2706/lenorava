/*
  =========================================
  LEARNOVA FRANCHISE HUB - UTILITY HELPERS
  =========================================
  Core helper utilities for formatting currency, rendering Lucide icons, 
  and handling key formatters.
*/

window.Helpers = {
  // Format currency value in INR (₹) or USD
  formatCurrency: function(val, currency = "INR") {
    const numeric = typeof val === 'string' ? parseFloat(val.replace(/[^\d.-]/g, '')) : val;
    if (isNaN(numeric)) return val;
    
    if (currency === "INR") {
      return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
      }).format(numeric);
    }
    
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(numeric);
  },

  // Format date strings cleanly
  formatDate: function(dateStr) {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return dateStr;
    
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  },

  // Compile Lucide Icon placeholder tag
  icon: function(name, classes = "w-4 h-4") {
    return `<i data-lucide="${name}" class="${classes}"></i>`;
  },

  // Re-run Lucide icon parser in the DOM
  refreshIcons: function() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  },

  // Local storage helpers
  storage: {
    get: function(key, fallback = null) {
      try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : fallback;
      } catch (e) {
        return fallback;
      }
    },
    set: function(key, val) {
      try {
        localStorage.setItem(key, JSON.stringify(val));
        return true;
      } catch (e) {
        return false;
      }
    }
  }
};
