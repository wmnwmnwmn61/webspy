// 等待DOM加载完成
window.addEventListener('DOMContentLoaded', function() {
    // 导航栏相关功能
    const navbar = document.getElementById('navbar');
    const menuBtn = document.getElementById('menuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const navLinks = document.querySelectorAll('.nav-link, #mobileMenu a');
    
    // 导航栏滚动效果
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('py-2', 'shadow-lg');
            navbar.classList.remove('py-3');
        } else {
            navbar.classList.add('py-3');
            navbar.classList.remove('py-2', 'shadow-lg');
        }
    });
    
    // 移动端菜单切换
    menuBtn.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
        if (!mobileMenu.classList.contains('hidden')) {
            menuBtn.innerHTML = '<i class="fa fa-times"></i>';
        } else {
            menuBtn.innerHTML = '<i class="fa fa-bars"></i>';
        }
    });
    
    // 平滑滚动到锚点
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // 关闭移动端菜单
                if (!mobileMenu.classList.contains('hidden')) {
                    mobileMenu.classList.add('hidden');
                    menuBtn.innerHTML = '<i class="fa fa-bars"></i>';
                }
            }
        });
    });
    
    // 模态框相关功能
    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modalTitle');
    const modalContent = document.getElementById('modalContent');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    
    // 打开模态框函数
    function openModal(type) {
        modal.classList.remove('hidden');
        
        if (type === 'login') {
            modalTitle.textContent = '登录';
            modalContent.innerHTML = `
                <form id="loginForm">
                    <div class="mb-4">
                        <label class="block mb-2">邮箱/手机号</label>
                        <input type="text" class="w-full bg-gray-800 border-2 border-green-500 p-2 px-4 text-green-400">
                    </div>
                    <div class="mb-4">
                        <label class="block mb-2">密码</label>
                        <input type="password" class="w-full bg-gray-800 border-2 border-green-500 p-2 px-4 text-green-400">
                    </div>
                    <button type="submit" class="btn-pixel bg-green-600 hover:bg-green-500 transition w-full py-2">登录</button>
                </form>
                <div class="mt-4 text-center text-sm text-gray-400">
                    <p>还没有账号？<button id="switchToRegister" class="text-green-400 hover:text-green-300">立即注册</button></p>
                </div>
            `;
            
            // 注册切换按钮
            document.getElementById('switchToRegister').addEventListener('click', function() {
                openModal('register');
            });
        } else if (type === 'register') {
            modalTitle.textContent = '注册';
            modalContent.innerHTML = `
                <form id="registerForm">
                    <div class="mb-4">
                        <label class="block mb-2">邮箱</label>
                        <input type="email" class="w-full bg-gray-800 border-2 border-green-500 p-2 px-4 text-green-400">
                    </div>
                    <div class="mb-4">
                        <label class="block mb-2">密码</label>
                        <input type="password" class="w-full bg-gray-800 border-2 border-green-500 p-2 px-4 text-green-400">
                    </div>
                    <div class="mb-4">
                        <label class="block mb-2">确认密码</label>
                        <input type="password" class="w-full bg-gray-800 border-2 border-green-500 p-2 px-4 text-green-400">
                    </div>
                    <button type="submit" class="btn-pixel bg-green-600 hover:bg-green-500 transition w-full py-2">注册</button>
                </form>
                <div class="mt-4 text-center text-sm text-gray-400">
                    <p>已有账号？<button id="switchToLogin" class="text-green-400 hover:text-green-300">立即登录</button></p>
                </div>
            `;
            
            // 登录切换按钮
            document.getElementById('switchToLogin').addEventListener('click', function() {
                openModal('login');
            });
        }
    }
    
    // 关闭模态框
    function closeModal() {
        modal.classList.add('hidden');
    }
    
    // 绑定模态框事件
    loginBtn.addEventListener('click', function() {
        openModal('login');
    });
    
    registerBtn.addEventListener('click', function() {
        openModal('register');
    });
    
    closeModalBtn.addEventListener('click', closeModal);
    
    // 点击模态框外部关闭
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // ESC键关闭模态框
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });
    
    // 职业匹配度测试表单提交
    const careerTestForm = document.getElementById('careerTestForm');
    
    if (careerTestForm) {
        careerTestForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // 获取表单数据
            const workType = document.querySelector('input[name="workType"]:checked')?.value;
            const techInterest = document.querySelector('input[name="techInterest"]:checked')?.value;
            
            if (!workType || !techInterest) {
                alert('请完成所有问题！');
                return;
            }
            
            // 根据答案给出匹配结果
            let result = '';
            
            if (workType === '1' && techInterest === '1') {
                result = 'AI内容策划师';
            } else if (workType === '1' && techInterest === '2') {
                result = 'AI产品经理';
            } else if (workType === '1' && techInterest === '3') {
                result = 'AI项目经理';
            } else if (workType === '2' && techInterest === '1') {
                result = 'AI数据分析师';
            } else if (workType === '2' && techInterest === '2') {
                result = 'AI运营分析师';
            } else if (workType === '2' && techInterest === '3') {
                result = 'AI算法工程师';
            } else if (workType === '3' && techInterest === '1') {
                result = 'AI内容创作者';
            } else if (workType === '3' && techInterest === '2') {
                result = 'AI设计师';
            } else if (workType === '3' && techInterest === '3') {
                result = 'AI前端工程师';
            }
            
            // 显示结果弹窗
            modalTitle.textContent = '职业匹配结果';
            modalContent.innerHTML = `
                <div class="text-center">
                    <div class="text-4xl mb-4">🎯</div>
                    <h3 class="text-xl font-bold mb-4">你最适合的AI岗位是：</h3>
                    <p class="text-2xl font-bold text-green-300 mb-6">${result}</p>
                    <p class="mb-6">这是根据你的兴趣和偏好推荐的岗位，点击下方按钮查看详细职业路径。</p>
                    <button class="btn-pixel bg-green-600 hover:bg-green-500 transition px-6 py-2" id="viewCareerPath">查看职业路径</button>
                </div>
            `;
            
            modal.classList.remove('hidden');
            
            // 查看职业路径按钮
            document.getElementById('viewCareerPath').addEventListener('click', function() {
                closeModal();
                document.querySelector('#path').scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
        });
    }
    
    // 技能树可视化
    const skillTree = document.getElementById('skillTree');
    
    if (skillTree) {
        // 创建技能节点
        const skills = [
            { id: 1, name: 'AI基础概念', icon: 'fa-robot', x: 50, y: 20 },
            { id: 2, name: '产品思维', icon: 'fa-cubes', x: 20, y: 50 },
            { id: 3, name: '数据分析', icon: 'fa-bar-chart', x: 50, y: 50 },
            { id: 4, name: '内容创作', icon: 'fa-pencil', x: 80, y: 50 },
            { id: 5, name: '项目管理', icon: 'fa-tasks', x: 20, y: 80 },
            { id: 6, name: '用户研究', icon: 'fa-users', x: 50, y: 80 },
            { id: 7, name: '技术沟通', icon: 'fa-comments', x: 80, y: 80 }
        ];
        
        // 创建技能连接线
        const connections = [
            { from: 1, to: 2 },
            { from: 1, to: 3 },
            { from: 1, to: 4 },
            { from: 2, to: 5 },
            { from: 2, to: 6 },
            { from: 3, to: 6 },
            { from: 3, to: 7 },
            { from: 4, to: 7 }
        ];
        
        // 绘制技能节点
        skills.forEach(skill => {
            const node = document.createElement('div');
            node.className = 'skill-node';
            node.style.left = `${skill.x}%`;
            node.style.top = `${skill.y}%`;
            node.innerHTML = `<i class="fa ${skill.icon}"></i><span>${skill.name}</span>`;
            
            // 添加点击事件
            node.addEventListener('click', function() {
                // 这里可以添加显示技能详情的逻辑
                alert(`技能: ${skill.name}\n点击查看详细学习路径和资源`);
            });
            
            skillTree.appendChild(node);
        });
        
        // 绘制技能连接线
        connections.forEach(connection => {
            const fromSkill = skills.find(skill => skill.id === connection.from);
            const toSkill = skills.find(skill => skill.id === connection.to);
            
            if (fromSkill && toSkill) {
                const connector = document.createElement('div');
                connector.className = 'skill-connector';
                
                // 计算连接线的位置和尺寸
                const fromX = fromSkill.x / 100 * skillTree.offsetWidth + 60;
                const fromY = fromSkill.y / 100 * skillTree.offsetHeight + 60;
                const toX = toSkill.x / 100 * skillTree.offsetWidth + 60;
                const toY = toSkill.y / 100 * skillTree.offsetHeight + 60;
                
                const dx = toX - fromX;
                const dy = toY - fromY;
                const distance = Math.sqrt(dx * dx + dy * dy);
                const angle = Math.atan2(dy, dx) * 180 / Math.PI;
                
                connector.style.left = `${fromX}px`;
                connector.style.top = `${fromY}px`;
                connector.style.width = `${distance}px`;
                connector.style.height = '4px';
                connector.style.transformOrigin = '0 50%';
                connector.style.transform = `rotate(${angle}deg)`;
                
                skillTree.appendChild(connector);
            }
        });
    }
    
    // 学习进度图表
    const progressChartCtx = document.getElementById('learningProgressChart');
    
    if (progressChartCtx) {
        new Chart(progressChartCtx, {
            type: 'line',
            data: {
                labels: ['第1周', '第2周', '第3周', '第4周', '第5周', '第6周'],
                datasets: [{
                    label: '技能掌握度',
                    data: [10, 25, 35, 45, 60, 75],
                    borderColor: '#22c55e',
                    backgroundColor: 'rgba(34, 197, 94, 0.2)',
                    borderWidth: 3,
                    pointBackgroundColor: '#16a34a',
                    pointRadius: 6,
                    pointHoverRadius: 8,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            color: '#4ade80',
                            font: {
                                family: 'Press Start 2P',
                                size: 10
                            }
                        }
                    },
                    tooltip: {
                        backgroundColor: '#1f2937',
                        titleColor: '#4ade80',
                        bodyColor: '#a7f3d0',
                        borderColor: '#22c55e',
                        borderWidth: 2,
                        padding: 10,
                        cornerRadius: 0,
                        font: {
                            family: 'Press Start 2P',
                            size: 8
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        grid: {
                            color: 'rgba(34, 197, 94, 0.1)'
                        },
                        ticks: {
                            color: '#4ade80',
                            font: {
                                family: 'Press Start 2P',
                                size: 8
                            },
                            stepSize: 20
                        }
                    },
                    x: {
                        grid: {
                            color: 'rgba(34, 197, 94, 0.1)'
                        },
                        ticks: {
                            color: '#4ade80',
                            font: {
                                family: 'Press Start 2P',
                                size: 8
                            }
                        }
                    }
                }
            }
        });
    }
    
    // 职位搜索功能
    const jobSearchForm = document.getElementById('jobSearchForm');
    
    if (jobSearchForm) {
        jobSearchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // 这里可以添加职位搜索的逻辑
            alert('搜索功能已触发！在实际应用中，这里会根据搜索条件筛选职位列表。');
        });
    }
    
    // 加载更多职位
    const loadMoreJobsBtn = document.getElementById('loadMoreJobsBtn');
    
    if (loadMoreJobsBtn) {
        loadMoreJobsBtn.addEventListener('click', function() {
            // 这里可以添加加载更多职位的逻辑
            this.innerHTML = '<i class="fa fa-spinner fa-spin mr-2"></i>加载中...';
            
            // 模拟加载延迟
            setTimeout(() => {
                this.innerHTML = '加载更多职位';
                alert('在实际应用中，这里会加载更多职位信息。');
            }, 1500);
        });
    }
    
    // 作品集评审按钮
    const portfolioReviewBtn = document.getElementById('portfolioReviewBtn');
    
    if (portfolioReviewBtn) {
        portfolioReviewBtn.addEventListener('click', function() {
            modalTitle.textContent = '作品集评审申请';
            modalContent.innerHTML = `
                <form id="portfolioReviewForm">
                    <div class="mb-4">
                        <label class="block mb-2">作品集链接</label>
                        <input type="text" class="w-full bg-gray-800 border-2 border-green-500 p-2 px-4 text-green-400" placeholder="请输入你的作品集链接">
                    </div>
                    <div class="mb-4">
                        <label class="block mb-2">期望评审方向</label>
                        <select class="w-full bg-gray-800 border-2 border-green-500 p-2 text-green-400">
                            <option value="product">产品设计</option>
                            <option value="content">内容创作</option>
                            <option value="other">其他方向</option>
                        </select>
                    </div>
                    <div class="mb-4">
                        <label class="block mb-2">备注（可选）</label>
                        <textarea class="w-full bg-gray-800 border-2 border-green-500 p-2 px-4 text-green-400" rows="3" placeholder="请输入你希望评审关注的重点"></textarea>
                    </div>
                    <button type="submit" class="btn-pixel bg-green-600 hover:bg-green-500 transition w-full py-2">提交申请</button>
                </form>
            `;
            
            modal.classList.remove('hidden');
            
            // 表单提交事件
            document.getElementById('portfolioReviewForm').addEventListener('submit', function(e) {
                e.preventDefault();
                alert('申请已提交！我们会在3个工作日内联系你进行作品集评审。');
                closeModal();
            });
        });
    }
    
    // 开始旅程按钮
    const startJourneyBtn = document.getElementById('startJourneyBtn');
    
    if (startJourneyBtn) {
        startJourneyBtn.addEventListener('click', function() {
            openModal('register');
        });
    }
    
    // 浏览职位按钮
    const exploreJobsBtn = document.getElementById('exploreJobsBtn');
    
    if (exploreJobsBtn) {
        exploreJobsBtn.addEventListener('click', function() {
            document.querySelector('#jobs').scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    }
    
    // 为所有卡片添加点击效果
    const cards = document.querySelectorAll('.path-card, .course-card, .template-card, .case-card');
    
    cards.forEach(card => {
        card.addEventListener('click', function(e) {
            // 避免点击按钮时触发卡片点击事件
            if (!e.target.closest('button')) {
                // 这里可以添加卡片详情页的逻辑
                const title = this.querySelector('h3, h4').textContent;
                alert(`查看${title}详情！在实际应用中，这里会跳转到详情页面。`);
            }
        });
    });
    
    // 添加页面载入动画
    document.body.classList.add('loaded');
});

// 添加一些额外的辅助函数
function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function animateValue(id, start, end, duration) {
    const obj = document.getElementById(id);
    if (!obj) return;
    
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        obj.innerHTML = Math.floor(progress * (end - start) + start);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}