import LineChartCard from '../components/LineChartCard.jsx';
import PieChartCard from '../components/PieChartCard.jsx';
import Insights from '../components/Insights.jsx';

const AnalyticsPage = () => (
  <div className="space-y-6">
    <h2 className="text-xl font-bold">Analytics</h2>
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
      <LineChartCard />
      <PieChartCard />
      <Insights />
    </div>
  </div>
);

export default AnalyticsPage;
