/**
 * Indian Standard Time (Asia/Kolkata) greeting helper.
 * Morning 05:00–11:59, Afternoon 12:00–16:59, Evening 17:00–04:59.
 */
export function getIndianGreeting() {
  try {
    const now = new Date();
    const hour =
      parseInt(
        new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Kolkata', hour: 'numeric', hour12: false }).format(now),
        10
      ) % 24;
    const istTime = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(now);

    let greeting = 'Good Morning';
    if (hour >= 12 && hour < 17) greeting = 'Good Afternoon';
    else if (hour >= 17 || hour < 5) greeting = 'Good Evening';

    return { greeting, istTime };
  } catch {
    const h = new Date().getHours();
    return { greeting: h < 12 ? 'Good Morning' : h < 17 ? 'Good Afternoon' : 'Good Evening', istTime: '' };
  }
}
