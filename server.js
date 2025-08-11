import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import crypto from 'crypto';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Serve static files from dist folder
app.use(express.static(path.join(__dirname, 'dist')));

// Common weak passwords (top 100 most common)
const COMMON_WEAK_PASSWORDS = [
  '123456', 'password', '12345678', 'qwerty', '123456789', '12345', '1234',
  '111111', '1234567', 'dragon', '123123', 'baseball', 'abc123', 'football',
  'monkey', 'letmein', '696969', 'shadow', 'master', '666666', 'qwertyuiop',
  '123321', 'mustang', '1234567890', 'michael', '654321', 'superman', '1qaz2wsx',
  '7777777', 'fuckyou', '121212', '000000', 'qazwsx', '123qwe', 'killer',
  'trustno1', 'jordan', 'jennifer', 'zxcvbnm', 'asdfgh', 'hunter', 'buster',
  'soccer', 'harley', 'batman', 'andrew', 'tigger', 'sunshine', 'iloveyou',
  'fuckme', '2000', 'charlie', 'robert', 'thomas', 'hockey', 'ranger',
  'daniel', 'starwars', 'klaster', '112233', 'george', 'asshole', 'computer',
  'michelle', 'jessica', 'pepper', '1111', 'zxcvbn', '555555', '11111111',
  '131313', 'freedom', '777777', 'pass', 'fuck', 'maggie', '159753',
  'aaaaaa', 'ginger', 'princess', 'joshua', 'cheese', 'amanda', 'summer',
  'love', 'ashley', '6969', 'nicole', 'chelsea', 'biteme', 'matthew',
  'access', 'yankees', '987654321', 'dallas', 'austin', 'thunder', 'taylor',
  'matrix', 'william', 'corvette', 'hello', 'martin', 'heather', 'secret',
  'merlin', 'diamond', '1234qwer', 'gfhjkm', 'hammer', 'silver', '222222',
  '88888888', 'anthony', 'justin', 'test', 'bailey', 'q1w2e3r4t5', 'patrick',
  'internet', 'scooter', 'orange', '11111', 'golfer', 'cookie', 'richard',
  'samantha', 'bigdog', 'guitar', 'jackson', 'whatever', 'mickey', 'chicken',
  'sparky', 'snoopy', 'maverick', 'phoenix', 'camaro', 'sexy', 'peanut',
  'morgan', 'welcome', 'falcon', 'cowboy', 'ferrari', 'samsung', 'andrea',
  'smokey', 'steelers', 'joseph', 'mercedes', 'dakota', 'arsenal', 'eagles',
  'melissa', 'boomer', 'booboo', 'spider', 'nascar', 'monster', 'tigers',
  'yellow', 'xxxxxx', '123123123', 'gateway', 'marina', 'diablo', 'bulldog',
  'qwer1234', 'compaq', 'purple', 'hardcore', 'banana', 'junior', 'hannah',
  '123654', 'porsche', 'lakers', 'iceman', 'money', 'cowboys', '987654',
  'london', 'tennis', '999999', 'ncc1701', 'coffee', 'scooby', '0000',
  'miller', 'boston', 'q1w2e3r4', 'fuckoff', 'brandon', 'yamaha', 'chester',
  'mother', 'forever', 'johnny', 'edward', '333333', 'oliver', 'redsox',
  'player', 'nikita', 'knight', 'fender', 'barney', 'midnight', 'please',
  'brandy', 'chicago', 'badboy', 'iwantu', 'slayer', 'rangers', 'charles',
  'angel', 'flower', 'bigdaddy', 'rabbit', 'wizard', 'bigdick', 'jasper',
  'enter', 'rachel', 'chris', 'steven', 'winner', 'adidas', 'victoria',
  'natasha', '1q2w3e4r', 'jasmine', 'winter', 'prince', 'panties', 'marine',
  'ghbdtn', 'fishing', 'cocacola', 'casper', 'james', '232323', 'raiders',
  '888888', 'marlboro', 'gandalf', 'asdfasdf', 'crystal', '87654321',
  '12344321', 'sexsex', 'golden', 'blowme', 'bigtits', '8675309', 'panther',
  'lauren', 'angela', 'bitch', 'spanky', 'thx1138', 'angels', 'madison',
  'winston', 'shannon', 'mike', 'toyota', 'blowjob', 'jordan23', 'canada',
  'sophie', 'Password', 'apples', 'dick', 'tiger', 'razz', '123abc',
  'pokemon', 'qazxsw', '55555', 'qwaszx', 'muffin', 'johnson', 'murphy',
  'cooper', 'jonathan', 'liverpoo', 'david', 'danielle', '159357', 'jackie',
  '1990', '123456a', '789456', 'turtle', 'horny', 'abcd1234', 'scorpion',
  'qazwsxedc', '101010', 'butter', 'carlos', 'password1', 'dennis', 'slipknot',
  'qwerty123', 'booger', 'asdf', '1991', 'black', 'startrek', '12341234',
  'cameron', 'newyork', 'rainbow', 'nathan', 'john', '1992', 'rocket',
  'viking', 'redskins', 'butthead', '(null)', 'trendy', 'goofy', 'wicked'
];

// SHA-1 hash function for Have I Been Pwned API
function sha1Hash(password) {
  return crypto.createHash('sha1').update(password).digest('hex').toUpperCase();
}

// Check if password is in Have I Been Pwned database
async function checkHaveIBeenPwned(password) {
  try {
    const hash = sha1Hash(password);
    const prefix = hash.substring(0, 5);
    const suffix = hash.substring(5);
    
    const response = await fetch(`https://api.pwnedpasswords.com/range/${prefix}`);
    
    if (!response.ok) {
      throw new Error('Failed to check Have I Been Pwned API');
    }
    
    const data = await response.text();
    const lines = data.split('\n');
    
    for (const line of lines) {
      const [hashSuffix, count] = line.split(':');
      if (hashSuffix === suffix) {
        return parseInt(count, 10);
      }
    }
    
    return 0;
  } catch (error) {
    console.error('Error checking Have I Been Pwned:', error);
    return 0; // Return 0 on error to avoid false positives
  }
}

// Password breach check endpoint
app.post('/api/check-breach', async (req, res) => {
  try {
    const { password } = req.body;
    
    if (!password) {
      return res.status(400).json({ error: 'Password is required' });
    }
    
    // Check against common weak passwords
    const isCommonWeak = COMMON_WEAK_PASSWORDS.includes(password.toLowerCase());
    
    // Check against Have I Been Pwned
    const breachCount = await checkHaveIBeenPwned(password);
    
    res.json({
      isBreached: breachCount > 0 || isCommonWeak,
      breachCount,
      isCommonWeak,
      message: isCommonWeak 
        ? 'This password is in our list of common weak passwords'
        : breachCount > 0 
        ? `This password has been found in ${breachCount.toLocaleString()} data breaches`
        : 'No breaches found for this password'
    });
  } catch (error) {
    console.error('Error checking password breach:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Catch all handler for React app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});