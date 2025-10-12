function App() {
  const [step, setStep] = React.useState(0);
  const [input, setInput] = React.useState('');
  const [logs, setLogs] = React.useState(['> Initializing OrbitOS Terminal...']);
  
  const story = [
    { cmd: 'whoami', response: 'root@orbitos' },
    { cmd: 'ls -la /hidden', response: 'drwxr-xr-x 2 root root 4096 Oct 12 2024 .secrets\n-rw------- 1 root root  256 Oct 12 2024 orbit.key' },
    { cmd: 'cat orbit.key', response: 'ERROR: Access denied. Quantum encryption detected.' },
    { cmd: 'sudo decrypt orbit.key', response: 'Decrypting... [████████████] 100%\nORBIT_SECRET: "The real treasure was the apps we made along the way"' },
    { cmd: 'exit', response: 'Connection terminated. Welcome to OrbitOS! 🚀' }
  ];
  
  const handleCommand = () => {
    if (step < story.length) {
      const current = story[step];
      setLogs(prev => [...prev, `> ${input}`, current.response]);
      setStep(step + 1);
      setInput('');
    }
  };
  
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleCommand();
    }
  };
  
  return React.createElement('div', {
    style: {
      backgroundColor: '#000',
      color: '#00ff00',
      fontFamily: 'Courier New, monospace',
      padding: '20px',
      height: '100%',
      overflow: 'auto'
    }
  }, [
    React.createElement('div', {
      key: 'header',
      style: { marginBottom: '20px', borderBottom: '1px solid #00ff00', paddingBottom: '10px' }
    }, '🔒 CLASSIFIED TERMINAL - ORBIT STATION ALPHA'),
    
    React.createElement('div', {
      key: 'logs',
      style: { marginBottom: '20px', minHeight: '200px' }
    }, logs.map((log, i) => 
      React.createElement('div', {
        key: i,
        style: { 
          marginBottom: '5px',
          color: log.startsWith('>') ? '#00ff00' : '#ffffff'
        }
      }, log)
    )),
    
    step < story.length ? React.createElement('div', {
      key: 'input-area',
      style: { display: 'flex', alignItems: 'center' }
    }, [
      React.createElement('span', { key: 'prompt' }, '> '),
      React.createElement('input', {
        key: 'input',
        type: 'text',
        value: input,
        onChange: (e) => setInput(e.target.value),
        onKeyPress: handleKeyPress,
        placeholder: step < story.length ? `Try: ${story[step].cmd}` : '',
        style: {
          backgroundColor: 'transparent',
          border: 'none',
          color: '#00ff00',
          fontFamily: 'inherit',
          fontSize: 'inherit',
          outline: 'none',
          flex: 1,
          marginLeft: '5px'
        }
      })
    ]) : React.createElement('div', {
      key: 'complete',
      style: { textAlign: 'center', color: '#ffff00', marginTop: '20px' }
    }, '🎉 Easter egg complete! You found the secret!')
  ]);
}