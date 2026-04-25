// 倒计时器实现
class CountdownTimer {
    constructor() {
        // 出生日期（演示数据，请修改为你自己的生日）
        this.birthDate = new Date(2000, 0, 1); // 月份从0开始，所以1月是0
        // 目标年龄（演示：80岁）
        this.targetDate = new Date(this.birthDate.getFullYear() + 80, this.birthDate.getMonth(), this.birthDate.getDate());
        this.currentNetworkTime = null;
        this.timeOffset = 0; // 网络时间与本地时间的偏移量
        this.intervalId = null;
        this.networkTimeUpdateInterval = null;
        this.initElements();
        this.fetchNetworkTime(); // 首次获取网络时间
        this.startTimer();
        this.startNetworkTimeUpdate(); // 每5分钟更新一次网络时间
    }

    initElements() {
        this.yearsElement = document.getElementById('years');
        this.monthsElement = document.getElementById('months');
        this.daysElement = document.getElementById('days');
        this.hours24Element = document.getElementById('hours-24');
        this.minutesElement = document.getElementById('minutes');
        this.secondsElement = document.getElementById('seconds');
    }

    // 获取网络时间
    fetchNetworkTime() {
        // 使用worldtimeapi.org获取网络时间
        fetch('https://worldtimeapi.org/api/ip')
            .then(response => response.json())
            .then(data => {
                const networkTime = new Date(data.datetime);
                const localTime = new Date();
                this.timeOffset = networkTime - localTime;
                this.currentNetworkTime = networkTime;
            })
            .catch(error => {
                console.error('获取网络时间失败，使用本地时间:', error);
                // 失败时使用本地时间
                this.timeOffset = 0;
                this.currentNetworkTime = new Date();
            });
    }

    // 每5分钟更新一次网络时间
    startNetworkTimeUpdate() {
        this.networkTimeUpdateInterval = setInterval(() => {
            this.fetchNetworkTime();
        }, 5 * 60 * 1000); // 5分钟
    }

    // 获取当前时间（优先使用网络时间）
    getCurrentTime() {
        const localTime = new Date();
        return new Date(localTime.getTime() + this.timeOffset);
    }

    startTimer() {
        // 立即更新一次
        this.updateCountdown();
        this.updateDisplay();
        // 每秒更新一次
        this.intervalId = setInterval(() => {
            this.updateCountdown();
            this.updateDisplay();
        }, 1000);
    }

    updateCountdown() {
        // 获取当前时间（优先使用网络时间）
        const now = this.getCurrentTime();
        // 计算时间差（毫秒）
        const timeDiff = this.targetDate - now;
        
        if (timeDiff <= 0) {
            // 倒计时结束
            this.years = 0;
            this.months = 0;
            this.days = 0;
            this.hours24 = 0;
            this.minutes = 0;
            this.seconds = 0;
            clearInterval(this.intervalId);
            clearInterval(this.networkTimeUpdateInterval);
            return;
        }
        
        // 计算年、月、日、时、分、秒
        // 简化计算：每年365天，每月30天
        const totalSeconds = Math.floor(timeDiff / 1000);
        const totalMinutes = Math.floor(totalSeconds / 60);
        const totalHours = Math.floor(totalMinutes / 60);
        const totalDays = Math.floor(totalHours / 24);
        
        this.years = Math.floor(totalDays / 365);
        const remainingDays = totalDays % 365;
        this.months = Math.floor(remainingDays / 30);
        this.days = remainingDays % 30;
        this.hours24 = totalHours % 24;
        this.minutes = totalMinutes % 60;
        this.seconds = totalSeconds % 60;
    }

    updateDisplay() {
        this.yearsElement.textContent = this.formatNumber(this.years);
        this.monthsElement.textContent = this.formatNumber(this.months);
        this.daysElement.textContent = this.formatNumber(this.days);
        this.hours24Element.textContent = this.formatNumber(this.hours24);
        this.minutesElement.textContent = this.formatNumber(this.minutes);
        this.secondsElement.textContent = this.formatNumber(this.seconds);
    }

    formatNumber(num) {
        return num.toString().padStart(2, '0');
    }
}

// 初始化倒计时器
window.addEventListener('DOMContentLoaded', () => {
    new CountdownTimer();
    
    // 10秒后显示跳转按钮
    setTimeout(() => {
        const jumpBtn = document.getElementById('jump-btn');
        if (jumpBtn) {
            jumpBtn.style.display = 'block';
        }
    }, 10000); // 10秒
});