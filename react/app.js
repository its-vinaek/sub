const e = React.createElement;

function App() {
  return e('div', {style: {fontFamily: 'Inter, system-ui, sans-serif', padding: 20, maxWidth: 900, margin: '0 auto'}},
    e('h1', null, 'Vinayak S Nair'),
    e('p', null, 'Front End Developer — attentive, analytical, and design-focused'),
    e('h2', null, 'Projects'),
    e('div', null,
      e('h3', null, 'Basic Calculator'),
      e('p', null, 'Command-line calculator in C.'),
      e('p', null, e('a', {href: '../projects/basic-calculator/calculator.c', download: true}, 'Download source'))
    ),
    e('h2', null, 'Contact'),
    e('p', null, e('a', {href: 'mailto:vinayaksnair44@gmail.com'}, 'vinayaksnair44@gmail.com'))
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(App));
