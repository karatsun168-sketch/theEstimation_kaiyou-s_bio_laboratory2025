// ==============================
// 統合データ（JavaScript内に全てのデータを含める）
// ==============================

// 研究室一覧データ
const LABORATORIES_DATA = [
    { "id": "lab1", "name": "水族生理学研究室(品川)" },
    { "id": "lab2", "name": "水族生理学研究室(館山)" },
    { "id": "lab3", "name": "水族生理学研究室（大泉）" },
    { "id": "lab4", "name": "水族病理学研究室" },
    { "id": "lab5", "name": "水族栄養学研究室" },
    { "id": "lab6", "name": "水族養殖学研究室" },
    { "id": "lab7", "name": "応用藻類学研究室" },
    { "id": "lab8", "name": "集団生物学研究室" },
    { "id": "lab9", "name": "増殖生態学研究室" },
    { "id": "lab10", "name": "資源解析学研究室" },
    { "id": "lab11", "name": "魚群制御学研究室" },
    { "id": "lab12", "name": "生産システム学研究室" },
    { "id": "lab13", "name": "ゲノム科学研究室" },
    { "id": "lab14", "name": "先端魚類防疫学研究室" },
    { "id": "lab15", "name": "応用微生物学研究室" }
];

// 第1巡のGPAライン基準値
const ROUND1_DATA = {
    "lab1": { "A": 1.0, "B": 1.0, "C": 1.0 },
    "lab2": { "A": 1.0, "B": 1.0, "C": 1.0 },
    "lab3": { "A": 1.0, "B": 1.0, "C": 1.0 },
    "lab4": { "A": 3.1, "B": 2.9, "C": 2.8 },
    "lab5": { "A": 1.0, "B": 1.0, "C": 1.0 },
    "lab6": { "A": 1.0, "B": 1.0, "C": 1.0 },
    "lab7": { "A": 3.4, "B": 3.2, "C": 3.1 },
    "lab8": { "A": 3.1, "B": 3.0, "C": 2.9 },
    "lab9": { "A": 3.3, "B": 3.2, "C": 2.9 },
    "lab10": { "A": 1.0, "B": 1.0, "C": 1.0 },
    "lab11": { "A": 2.9, "B": 2.6, "C": 1.0 },
    "lab12": { "A": 1.0, "B": 1.0, "C": 1.0 },
    "lab13": { "A": 2.5, "B": 1.0, "C": 1.0 },
    "lab14": { "A": 1.0, "B": 1.0, "C": 1.0 },
    "lab15": { "A": 1.0, "B": 1.0, "C": 1.0 }
};

// 第2巡のGPAライン基準値
const ROUND2_DATA = {
    "lab1": { "A": 1.0, "B": 1.0, "C": 1.0 },
    "lab2": { "A": 1.0, "B": 1.0, "C": 1.0 },
    "lab3": { "A": 1.0, "B": 1.0, "C": 1.0 },
    "lab4": { "A": 10.0, "B": 10.0, "C": 10.0 },
    "lab5": { "A": 1.0, "B": 1.0, "C": 1.0 },
    "lab6": { "A": 2.7, "B": 1.0, "C": 1.0 },
    "lab7": { "A": 10.0, "B": 10.0, "C": 10.0 },
    "lab8": { "A": 10.0, "B": 10.0, "C": 10.0 },
    "lab9": { "A": 10.0, "B": 10.0, "C": 10.0 },
    "lab10": { "A": 1.0, "B": 1.0, "C": 1.0 },
    "lab11": { "A": 10.0, "B": 10.0, "C": 10.0 },
    "lab12": { "A": 2.9, "B": 1.0, "C": 1.0 },
    "lab13": { "A": 2.5, "B": 1.0, "C": 1.0 },
    "lab14": { "A": 1.0, "B": 1.0, "C": 1.0 },
    "lab15": { "A": 1.0, "B": 1.0, "C": 1.0 }
};

// 第3巡のGPAライン基準値
const ROUND3_DATA = {
    "lab1": { "A": 1.0, "B": 1.0, "C": 1.0 },
    "lab2": { "A": 1.0, "B": 1.0, "C": 1.0 },
    "lab3": { "A": 1.0, "B": 1.0, "C": 1.0 },
    "lab4": { "A": 10.0, "B": 10.0, "C": 10.0 },
    "lab5": { "A": 1.0, "B": 1.0, "C": 1.0 },
    "lab6": { "A": 3.0, "B": 2.8, "C": 1.0 },
    "lab7": { "A": 10.0, "B": 10.0, "C": 10.0 },
    "lab8": { "A": 10.0, "B": 10.0, "C": 10.0 },
    "lab9": { "A": 10.0, "B": 10.0, "C": 10.0 },
    "lab10": { "A": 1.0, "B": 1.0, "C": 1.0 },
    "lab11": { "A": 10.0, "B": 10.0, "C": 10.0 },
    "lab12": { "A": 1.0, "B": 1.0, "C": 1.0 },
    "lab13": { "A": 1.0, "B": 1.0, "C": 1.0 },
    "lab14": { "A": 1.0, "B": 1.0, "C": 1.0 },
    "lab15": { "A": 1.0, "B": 1.0, "C": 1.0 }
};



// ==============================
// アプリケーションの状態管理
// ==============================

const AppState = {
    data: {
        labs: LABORATORIES_DATA,
        round1: ROUND1_DATA,
        round2: ROUND2_DATA,
        round3: ROUND3_DATA
    },
    selectedLabs: {
        first: null,
        second: null,
        third: null
    },
    gpa: 3.0
};

// ==============================
// ユーティリティ関数
// ==============================

// 必要なGPAテキストを取得
function getRequiredGpaText(gpa, cutoff) {
    if (gpa >= cutoff.A) return 'Aライン達成';
    if (gpa >= cutoff.B) return `Aラインまで +${(cutoff.A - gpa).toFixed(2)}`;
    if (gpa >= cutoff.C) return `Bラインまで +${(cutoff.B - gpa).toFixed(2)}`;
    return `Cラインまで +${(cutoff.C - gpa).toFixed(2)}`;
}

// 選択された研究室の数を取得
function getSelectedLabsCount() {
    let count = 0;
    if (AppState.selectedLabs.first) count++;
    if (AppState.selectedLabs.second) count++;
    if (AppState.selectedLabs.third) count++;
    return count;
}

// ライン判定関数
function determineLine(gpa, cutoffs) {
    if (cutoffs.A && gpa >= cutoffs.A) return 'Aライン';
    if (cutoffs.B && gpa >= cutoffs.B) return 'Bライン';
    if (cutoffs.C && gpa >= cutoffs.C) return 'Cライン';
    return 'Dライン';
}

// ラインのクラス名を取得
function getLineClass(line) {
    return line.toLowerCase().replace('ライン', '-line');
}

// ラインの説明を取得
function getLineDescription(line) {
    const descriptions = {
        'Aライン': 'ほぼ確実に合格',
        'Bライン': '高確率で合格',
        'Cライン': 'ボーダーライン',
        'Dライン': '合格可能性低め'
    };
    return descriptions[line] || '';
}

// 選択済み研究室の数を更新
function updateSelectedCount() {
    const first = document.getElementById('first-choice').value;
    const second = document.getElementById('second-choice').value;
    const third = document.getElementById('third-choice').value;
    
    let count = 0;
    if (first) count++;
    if (second) count++;
    if (third) count++;
    
    document.getElementById('selected-count').textContent = count;
    
    // 状態を更新
    AppState.selectedLabs = {
        first: first || null,
        second: second || null,
        third: third || null
    };
}

// ==============================
// 結果表示関数
// ==============================

// 結果を表示
function displayResult() {
    const gpa = AppState.gpa;
    const data = AppState.data;
    const { first, second, third } = AppState.selectedLabs;
    
    const resultDiv = document.getElementById('result');
    const resultSummary = document.getElementById('result-summary');
    
    // 入力チェック
    if (!gpa || gpa < 0 || gpa > 4.0 || isNaN(gpa)) {
        resultDiv.innerHTML = `
            <div class="no-result">
                <i class="fas fa-exclamation-triangle"></i>
                <p>有効なGPAを入力してください（0.0〜4.0）</p>
            </div>
        `;
        resultSummary.textContent = 'GPAを入力してください';
        return;
    }
    
    if (!first) {
        resultDiv.innerHTML = `
            <div class="no-result">
                <i class="fas fa-exclamation-triangle"></i>
                <p>第1志望を選択してください</p>
            </div>
        `;
        resultSummary.textContent = '第1志望を選択してください';
        return;
    }
    
    // 結果を構築
    resultDiv.innerHTML = '';
    resultSummary.textContent = `GPA: ${gpa.toFixed(2)} - ${getSelectedLabsCount()}研究室を評価中`;
    
    // 各巡ごとに結果を表示
    const rounds = [
        { id: 'round1', name: '第1巡', data: data.round1, icon: 'fas fa-flag' },
        { id: 'round2', name: '第2巡', data: data.round2, icon: 'fas fa-flag-checkered' },
        { id: 'round3', name: '第3巡', data: data.round3, icon: 'fas fa-medal' }
    ];
    
    let hasResults = false;
    
    rounds.forEach(round => {
        const roundSection = document.createElement('div');
        roundSection.className = 'round-section';
        roundSection.innerHTML = `
            <h3><i class="${round.icon}"></i> ${round.name}の結果</h3>
        `;
        
        // 各志望研究室の結果を追加
        const priorities = [
            { id: first, name: '第1志望', type: 'first' },
            { id: second, name: '第2志望', type: 'second' },
            { id: third, name: '第3志望', type: 'third' }
        ];
        
        let roundHasResults = false;
        
        priorities.forEach(priority => {
            if (!priority.id) return;
            
            const lab = data.labs.find(l => l.id === priority.id);
            const cutoff = round.data[priority.id];
            
            if (!lab || !cutoff) return;
            
            const line = determineLine(gpa, cutoff);
            const lineClass = getLineClass(line);
            const lineDescription = getLineDescription(line);
            
            const resultItem = document.createElement('div');
            resultItem.className = `result-item ${lineClass}`;
            resultItem.innerHTML = `
                <div style="display: flex; align-items: center; margin-bottom: 8px;">
                    <span class="result-priority ${priority.type === 'first' ? 'priority-1' : 
                                                  priority.type === 'second' ? 'priority-2' : 'priority-3'}">
                        ${priority.name}
                    </span>
                    <span class="result-lab-name">${lab.name}</span>
                </div>
                <div class="result-line">
                    <strong>${line}</strong>
                    <span style="font-size: 0.9em; opacity: 0.9;">${lineDescription}</span>
                </div>
                <div class="result-details">
                    <div class="result-detail-item">
                        <i class="fas fa-user-graduate"></i>
                        <strong>あなたのGPA:</strong> ${gpa.toFixed(2)}
                    </div>
                    <div class="result-detail-item">
                        <i class="fas fa-chart-line"></i>
                        <strong>${round.name}基準:</strong> A=${cutoff.A}, B=${cutoff.B}, C=${cutoff.C}
                    </div>
                    <div class="result-detail-item">
                        <i class="fas fa-calculator"></i>
                        <strong>必要GPA:</strong> ${getRequiredGpaText(gpa, cutoff)}
                    </div>
                </div>
            `;
            
            roundSection.appendChild(resultItem);
            roundHasResults = true;
            hasResults = true;
        });
        
        if (roundHasResults) {
            resultDiv.appendChild(roundSection);
        }
    });
    
    if (!hasResults) {
        resultDiv.innerHTML = `
            <div class="no-result">
                <i class="fas fa-info-circle"></i>
                <p>選択された研究室のデータが見つかりませんでした。</p>
            </div>
        `;
    }
}

// ==============================
// 初期化とイベント設定
// ==============================

// リセット機能
function setupResetButton() {
    const resetBtn = document.getElementById('reset-btn');
    
    resetBtn.addEventListener('click', function() {
        // GPAをリセット
        document.getElementById('gpa').value = '3.0';
        AppState.gpa = 3.0;
        
        // 選択をリセット
        document.getElementById('first-choice').selectedIndex = 0;
        document.getElementById('second-choice').selectedIndex = 0;
        document.getElementById('third-choice').selectedIndex = 0;
        
        // 状態をリセット
        AppState.selectedLabs = {
            first: null,
            second: null,
            third: null
        };
        
        // 表示を更新
        updateSelectedCount();
        
        // 結果をクリア
        const resultDiv = document.getElementById('result');
        const resultSummary = document.getElementById('result-summary');
        
        resultDiv.innerHTML = `
            <div class="no-result">
                <i class="fas fa-clipboard-list"></i>
                <p>GPAと志望研究室を入力して「判定する」ボタンを押してください</p>
            </div>
        `;
        
        resultSummary.textContent = '判定結果がここに表示されます';
    });
}

// イベントリスナーの設定
function setupEventListeners() {
    // 研究室選択変更時の処理
    const selects = ['first-choice', 'second-choice', 'third-choice'];
    selects.forEach(id => {
        document.getElementById(id).addEventListener('change', updateSelectedCount);
    });
    
    // GPA入力変更時の処理
    document.getElementById('gpa').addEventListener('input', function() {
        const value = parseFloat(this.value);
        if (!isNaN(value) && value >= 0 && value <= 4.0) {
            AppState.gpa = value;
        }
    });
    
    // 判定ボタンの処理
    document.getElementById('check-btn').addEventListener('click', function() {
        const gpaInput = document.getElementById('gpa');
        const gpa = parseFloat(gpaInput.value);
        
        if (!gpaInput.value.trim()) {
            alert('GPAを入力してください');
            gpaInput.focus();
            return;
        }
        
        if (isNaN(gpa) || gpa < 0 || gpa > 4.0) {
            alert('有効なGPAを入力してください（0.0〜4.0）');
            gpaInput.focus();
            gpaInput.select();
            return;
        }
        
        AppState.gpa = gpa;
        
        if (!AppState.selectedLabs.first) {
            alert('第1志望を選択してください');
            document.getElementById('first-choice').focus();
            return;
        }
        
        displayResult();
    });
    
    // Enterキーでも判定できるようにする
    document.getElementById('gpa').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            document.getElementById('check-btn').click();
        }
    });
}

// アプリケーション初期化
function initializeApp() {
    console.log('研究室合格ライン判定システムを初期化します...');
    
    try {
        // 状態を初期化
        AppState.gpa = 3.0;
        
        // 初期選択状態を更新
        updateSelectedCount();
        
        // イベントリスナーを設定
        setupEventListeners();
        setupResetButton();
        
        // 初期メッセージを設定
        const resultSummary = document.getElementById('result-summary');
        resultSummary.textContent = '準備完了！GPAと志望研究室を入力してください';
        
        console.log('システム初期化完了');
        console.log('利用可能な研究室:', AppState.data.labs.length + '件');
        console.log('初期GPA:', AppState.gpa);
        
    } catch (error) {
        console.error('初期化エラー:', error);
        alert('システムの初期化中にエラーが発生しました。ページを再読み込みしてください。');
    }
}

// DOMが読み込まれたら初期化を開始
document.addEventListener('DOMContentLoaded', initializeApp);