import Container from "./components/Container";
import Background from "./components/Backgroung";
import { ThemeButton } from "./components/ThemeButton";
import H1 from "./components/H1";
import H3 from "./components/H3";
import InLine from "./components/Inline";
import H4 from "./components/H4";
import XPBar from "./components/XPBar";
import H2 from "./components/H2";
import ImgTag from "./components/ImgTag";
import incomeIcon from "./assets/icons/income.svg";
import expenseIcon from "./assets/icons/expense.svg";
import investIcon from "./assets/icons/invest.svg";
import liquidIcon from "./assets/icons/liquid.svg";
import LineChart from "./components/LineChart";
import PieChart from "./components/PieChart";
import incomeInvestIcon from "./assets/icons/income-invest.svg";
import billIcon from "./assets/icons/bill.svg";
import cardIcon from "./assets/icons/card.svg";
import creditIcon from "./assets/icons/credit.svg";

function App() {
  return (
    <Background>
      <header>
        <ThemeButton />
      </header>
      <Container>
        <H3>Psychic Power Level (Total Balance)</H3>
        <H1>R$ 1.240.500,00</H1>
        <InLine>
          <H4>Power Reserves</H4>
          <H4 color="blue">85% Capacity</H4>
        </InLine>
        <XPBar percentage={85} />
      </Container>
      <InLine>
        <Container borderColor="red">
          <InLine>
            <H3 color="white">Total Income</H3>
            <ImgTag src={incomeIcon} />
          </InLine>
          <H2 shadow="red">+R$ 85.000</H2>
          <H4 color="green">R$ 59.000 no passado</H4>
        </Container>
        <Container borderColor="red">
          <InLine>
            <H3 color="white">Total Expenses</H3>
            <ImgTag src={expenseIcon} />
          </InLine>
          <H2 shadow="red">-R$ 12.400</H2>
          <H4 color="red">R$ 8.000 no passado</H4>
        </Container>
        <Container borderColor="red">
          <InLine>
            <H3 color="white">To Invest</H3>
            <ImgTag src={investIcon} />
          </InLine>
          <H2 shadow="red">R$ 72.600</H2>
          <H4 color="blue">R$ 4.500 no passado</H4>
        </Container>
        <Container borderColor="red">
          <InLine>
            <H3 color="white">Available Liquid</H3>
            <ImgTag src={liquidIcon} />
          </InLine>
          <H2 shadow="red">R$ 45.000</H2>
          <H4 color="purple">R$ 10.000 no passado</H4>
        </Container>
      </InLine>
      <InLine>
        <Container borderColor="green">
          <H3 color="green">Invest</H3>
          <H2 shadow="green">R$ 4.500</H2>
          <LineChart
            data={[
              { name: "Abril", value: 650 },
              { name: "Maio", value: 1000 },
              { name: "Junho", value: 1550 },
              { name: "Julho", value: 2300 },
              { name: "Agosto", value: 3000 },
              { name: "Setembro", value: 3750 },
              { name: "Outubro", value: 4500 },
              { name: "Novembro", value: 5250 },
            ]}
          />
        </Container>
        <Container borderColor="green">
          <H3 color="green">Expenses</H3>
          <H2 shadow="green">R$ 1.500</H2>
          <PieChart
            data={[
              { name: "Investimento", value: 750 },
              { name: "Psiquiatra", value: 350 },
              { name: "Fatura", value: 500 },
              { name: "Outros", value: 50 },
            ]}
          />
        </Container>
      </InLine>
      <InLine>
        <Container borderColor="purple">
          <InLine>
            <H3 color="white">Income Invest</H3>
            <ImgTag src={incomeInvestIcon} />
          </InLine>
          <H2 shadow="purple">R$ 45,96</H2>
          <H4 color="purple">R$ 37,52 no passado</H4>
        </Container>
        <Container borderColor="purple">
          <InLine>
            <H3 color="white">Recurring Expenses</H3>
            <ImgTag src={billIcon} />
          </InLine>
          <H2 shadow="purple">R$ 250,00</H2>
          <H4 color="blue">R$ 110,00 no passado</H4>
        </Container>
        <Container borderColor="purple">
          <InLine>
            <H3 color="white">Bill</H3>
            <ImgTag src={cardIcon} />
          </InLine>
          <H2 shadow="purple">R$ 466,92</H2>
          <H4 color="red">R$ 850 no passado</H4>
        </Container>
        <Container borderColor="purple">
          <InLine>
            <H3 color="white">available credit</H3>
            <ImgTag src={creditIcon} />
          </InLine>
          <H2 shadow="purple">R$ 211,86</H2>
          <H4 color="green">R$ 1.123,14 usados</H4>
        </Container>
      </InLine>
    </Background>
  );
}

export default App;
