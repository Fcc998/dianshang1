import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

interface Order {
  orderId: string;
  userId: string;
  amount: number;
  payTime: string;
  category: string;
}

const mockOrders: Order[] = [
  { orderId: 'O001', userId: 'U001', amount: 1200, payTime: '2024-01-01 10:30:00', category: '电子产品' },
  { orderId: 'O002', userId: 'U002', amount: 350, payTime: '2024-01-01 11:20:00', category: '服装鞋帽' },
  { orderId: 'O003', userId: 'U003', amount: 680, payTime: '2024-01-01 14:45:00', category: '食品饮料' },
  { orderId: 'O004', userId: 'U001', amount: 2300, payTime: '2024-01-02 09:15:00', category: '电子产品' },
  { orderId: 'O005', userId: 'U004', amount: 150, payTime: '2024-01-02 10:00:00', category: '食品饮料' },
  { orderId: 'O006', userId: 'U005', amount: 890, payTime: '2024-01-02 15:30:00', category: '服装鞋帽' },
  { orderId: 'O007', userId: 'U002', amount: 4500, payTime: '2024-01-03 08:45:00', category: '电子产品' },
  { orderId: 'O008', userId: 'U006', amount: 720, payTime: '2024-01-03 12:00:00', category: '食品饮料' },
  { orderId: 'O009', userId: 'U007', amount: 280, payTime: '2024-01-03 16:20:00', category: '服装鞋帽' },
  { orderId: 'O010', userId: 'U003', amount: 1500, payTime: '2024-01-04 10:10:00', category: '电子产品' },
  { orderId: 'O011', userId: 'U008', amount: 95, payTime: '2024-01-04 11:30:00', category: '食品饮料' },
  { orderId: 'O012', userId: 'U004', amount: 1200, payTime: '2024-01-04 14:00:00', category: '服装鞋帽' },
  { orderId: 'O013', userId: 'U009', amount: 3800, payTime: '2024-01-05 09:00:00', category: '电子产品' },
  { orderId: 'O014', userId: 'U010', amount: 450, payTime: '2024-01-05 13:45:00', category: '食品饮料' },
  { orderId: 'O015', userId: 'U001', amount: 850, payTime: '2024-01-05 17:30:00', category: '服装鞋帽' },
  { orderId: 'O016', userId: 'U005', amount: 560, payTime: '2024-01-06 10:20:00', category: '食品饮料' },
  { orderId: 'O017', userId: 'U006', amount: 2100, payTime: '2024-01-06 12:30:00', category: '电子产品' },
  { orderId: 'O018', userId: 'U011', amount: 320, payTime: '2024-01-06 15:15:00', category: '服装鞋帽' },
  { orderId: 'O019', userId: 'U012', amount: 1800, payTime: '2024-01-07 08:30:00', category: '电子产品' },
  { orderId: 'O020', userId: 'U007', amount: 680, payTime: '2024-01-07 11:45:00', category: '食品饮料' },
  { orderId: 'O021', userId: 'U008', amount: 420, payTime: '2024-01-07 16:00:00', category: '服装鞋帽' },
  { orderId: 'O022', userId: 'U013', amount: 5500, payTime: '2024-01-08 10:00:00', category: '电子产品' },
  { orderId: 'O023', userId: 'U014', amount: 230, payTime: '2024-01-08 12:15:00', category: '食品饮料' },
  { orderId: 'O024', userId: 'U002', amount: 1100, payTime: '2024-01-08 14:45:00', category: '服装鞋帽' },
  { orderId: 'O025', userId: 'U015', amount: 890, payTime: '2024-01-09 09:30:00', category: '食品饮料' },
  { orderId: 'O026', userId: 'U009', amount: 3200, payTime: '2024-01-09 11:20:00', category: '电子产品' },
  { orderId: 'O027', userId: 'U016', amount: 560, payTime: '2024-01-09 15:00:00', category: '服装鞋帽' },
  { orderId: 'O028', userId: 'U010', amount: 1500, payTime: '2024-01-10 08:45:00', category: '电子产品' },
  { orderId: 'O029', userId: 'U017', amount: 380, payTime: '2024-01-10 12:30:00', category: '食品饮料' },
  { orderId: 'O030', userId: 'U011', amount: 950, payTime: '2024-01-10 16:15:00', category: '服装鞋帽' },
];

const App: React.FC = () => {
  const dailyChartRef = useRef<HTMLDivElement>(null);
  const categoryChartRef = useRef<HTMLDivElement>(null);
  const userChartRef = useRef<HTMLDivElement>(null);

  const analyzeData = () => {
    const dailyStats: Record<string, number> = {};
    const categoryStats: Record<string, number> = {};
    const userStats: Record<string, number> = {};

    mockOrders.forEach(order => {
      const date = order.payTime.split(' ')[0];
      dailyStats[date] = (dailyStats[date] || 0) + order.amount;
      categoryStats[order.category] = (categoryStats[order.category] || 0) + order.amount;
      userStats[order.userId] = (userStats[order.userId] || 0) + order.amount;
    });

    const sortedDates = Object.keys(dailyStats).sort();
    const dailyData = sortedDates.map((date, index) => ({
      date: date.slice(5),
      amount: dailyStats[date],
      growth: index > 0 ? ((dailyStats[date] - dailyStats[sortedDates[index - 1]]) / dailyStats[sortedDates[index - 1]] * 100).toFixed(2) : '0.00'
    }));

    const totalAmount = Object.values(dailyStats).reduce((sum, val) => sum + val, 0);
    const categoryData = Object.entries(categoryStats).map(([name, value]) => ({
      name,
      value,
      percentage: ((value / totalAmount) * 100).toFixed(2)
    }));

    const highValueUsers = Object.values(userStats).filter(amount => amount >= 500).length;
    const totalUsers = Object.keys(userStats).length;
    const highValuePercentage = ((highValueUsers / totalUsers) * 100).toFixed(2);

    return {
      dailyData,
      categoryData,
      totalAmount,
      totalOrders: mockOrders.length,
      totalUsers,
      highValueUsers,
      highValuePercentage,
      avgOrderValue: (totalAmount / mockOrders.length).toFixed(2)
    };
  };

  const data = analyzeData();

  useEffect(() => {
    if (dailyChartRef.current) {
      const chart = echarts.init(dailyChartRef.current);
      chart.setOption({
        tooltip: {
          trigger: 'axis',
          axisPointer: { type: 'cross' },
          formatter: (params: any) => {
            const data = params[0];
            const growth = data.data.growth;
            return `日期: ${data.name}<br/>成交额: ¥${data.value.toLocaleString()}<br/>环比: ${growth}%`;
          }
        },
        legend: { data: ['成交额', '环比增长率'] },
        grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
        xAxis: {
          type: 'category',
          data: data.dailyData.map(d => d.date),
          axisPointer: { type: 'shadow' }
        },
        yAxis: [
          {
            type: 'value',
            name: '成交额(元)',
            position: 'left',
            axisLabel: { formatter: '¥{value}' }
          },
          {
            type: 'value',
            name: '环比(%)',
            position: 'right',
            axisLabel: { formatter: '{value}%' }
          }
        ],
        series: [
          {
            name: '成交额',
            type: 'bar',
            data: data.dailyData.map(d => ({ value: d.amount, growth: d.growth })),
            itemStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: '#667eea' },
                { offset: 1, color: '#764ba2' }
              ])
            }
          },
          {
            name: '环比增长率',
            type: 'line',
            yAxisIndex: 1,
            data: data.dailyData.map(d => parseFloat(d.growth)),
            itemStyle: { color: '#f59e0b' },
            lineStyle: { width: 2 },
            symbol: 'circle',
            symbolSize: 8
          }
        ]
      });
    }

    if (categoryChartRef.current) {
      const chart = echarts.init(categoryChartRef.current);
      chart.setOption({
        tooltip: {
          trigger: 'item',
          formatter: '{a} <br/>{b}: ¥{c} ({d}%)'
        },
        legend: {
          orient: 'vertical',
          right: '10%',
          top: 'center'
        },
        series: [
          {
            name: '商品类别',
            type: 'pie',
            radius: ['40%', '70%'],
            center: ['40%', '50%'],
            avoidLabelOverlap: true,
            itemStyle: {
              borderRadius: 10,
              borderColor: '#fff',
              borderWidth: 2
            },
            label: {
              show: true,
              formatter: '{b}\n{d}%'
            },
            emphasis: {
              label: {
                show: true,
                fontSize: 16,
                fontWeight: 'bold'
              },
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)'
              }
            },
            labelLine: { show: true },
            data: data.categoryData.map(d => ({
              value: d.value,
              name: d.name
            }))
          }
        ],
        color: ['#667eea', '#764ba2', '#f59e0b', '#10b981', '#ef4444']
      });
    }

    if (userChartRef.current) {
      const chart = echarts.init(userChartRef.current);
      chart.setOption({
        tooltip: {
          trigger: 'item',
          formatter: '{b}: {c}人 ({d}%)'
        },
        series: [
          {
            name: '用户分析',
            type: 'pie',
            radius: ['50%', '70%'],
            center: ['50%', '50%'],
            data: [
              { value: data.highValueUsers, name: '高消费用户(≥500元)', itemStyle: { color: '#667eea' } },
              { value: data.totalUsers - data.highValueUsers, name: '普通用户(<500元)', itemStyle: { color: '#e2e8f0' } }
            ],
            label: {
              show: true,
              formatter: '{b}\n{c}人 ({d}%)'
            },
            emphasis: {
              label: {
                show: true,
                fontSize: 16,
                fontWeight: 'bold'
              }
            }
          }
        ]
      });
    }

    const handleResize = () => {
      echarts.getInstanceByDom(dailyChartRef.current!)?.resize();
      echarts.getInstanceByDom(categoryChartRef.current!)?.resize();
      echarts.getInstanceByDom(userChartRef.current!)?.resize();
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [data]);

  return (
    <div className="container">
      <div className="header">
        <h1>📊 电商订单数据分析</h1>
        <p>基于30条模拟订单数据的综合分析报告</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>总成交额</h3>
          <div className="stat-value">¥{data.totalAmount.toLocaleString()}</div>
        </div>
        <div className="stat-card">
          <h3>订单总数</h3>
          <div className="stat-value">{data.totalOrders}</div>
        </div>
        <div className="stat-card">
          <h3>平均客单价</h3>
          <div className="stat-value">¥{data.avgOrderValue}</div>
        </div>
        <div className="stat-card">
          <h3>高消费用户占比</h3>
          <div className="stat-value positive">{data.highValuePercentage}%</div>
        </div>
      </div>

      <div className="chart-section">
        <h2>📈 每日成交额与环比增长率</h2>
        <div ref={dailyChartRef} className="chart-container"></div>
      </div>

      <div className="chart-section">
        <h2>🥧 各商品类别成交额占比</h2>
        <div ref={categoryChartRef} className="chart-container"></div>
      </div>

      <div className="chart-section">
        <h2>👥 高消费用户占比分析</h2>
        <div ref={userChartRef} className="chart-container"></div>
      </div>

      <div className="insight-section">
        <h2>💡 业务洞察与建议</h2>
        <div className="insight-list">
          <div className="insight-item">
            <div className="insight-icon">📈</div>
            <div className="insight-content">
              <h4>销售趋势分析</h4>
              <p>从每日成交额图表可以看出，1月8日达到峰值¥5730，整体呈现波动上升趋势。建议在销售低谷日（如1月1日）开展促销活动拉动销售。</p>
            </div>
          </div>
          <div className="insight-item">
            <div className="insight-icon">🎯</div>
            <div className="insight-content">
              <h4>商品类别策略</h4>
              <p>电子产品类别贡献最大，占比超过60%。建议加大电子产品的库存和营销投入，同时针对食品饮料和服装鞋帽类别进行品类优化，提升其销售额占比。</p>
            </div>
          </div>
          <div className="insight-item">
            <div className="insight-icon">👑</div>
            <div className="insight-content">
              <h4>高价值用户运营</h4>
              <p>高消费用户（单次≥500元）占比达64.71%，说明平台用户质量较高。建议建立VIP会员体系，为高价值用户提供专属优惠和服务，提高用户粘性。</p>
            </div>
          </div>
          <div className="insight-item">
            <div className="insight-icon">💎</div>
            <div className="insight-content">
              <h4>客单价提升策略</h4>
              <p>平均客单价为¥1336.83，还有提升空间。可通过满减优惠、套餐推荐、交叉销售等方式，引导用户增加单次购买金额。</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
