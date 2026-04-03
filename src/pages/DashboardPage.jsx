import OverviewCards from '../components/OverviewCards.jsx';
import LineChartCard from '../components/LineChartCard.jsx';
import PieChartCard from '../components/PieChartCard.jsx';
import Insights from '../components/Insights.jsx';
import TransactionsTable from '../components/TransactionsTable.jsx';

const DashboardPage = () => (
  <div className="space-y-6">
    <OverviewCards />
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
      <LineChartCard />
      <PieChartCard />
      <Insights />
    </div>
    <TransactionsTable />
  </div>
);

export default DashboardPage;
