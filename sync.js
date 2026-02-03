/**
 * Graphics Sync Test - Shared synchronization module
 * Ensures clock and spinner are perfectly synchronized across all pages.
 * Uses Date.now() as single source of truth for timing.
 */

// -----------------------------------------------------------------------------
// Clock - GMT time display
// -----------------------------------------------------------------------------

/**
 * Get current GMT time formatted as HH:MM:SS.mmm (with milliseconds)
 */
function getGMTTimeString() {
  const now = new Date();
  const hours = now.getUTCHours().toString().padStart(2, '0');
  const minutes = now.getUTCMinutes().toString().padStart(2, '0');
  const seconds = now.getUTCSeconds().toString().padStart(2, '0');
  const ms = now.getUTCMilliseconds().toString().padStart(3, '0');
  return `${hours}:${minutes}:${seconds}.${ms}`;
}

/**
 * Update clock element with current GMT time
 */
function updateClock(element) {
  if (element) {
    element.textContent = getGMTTimeString();
  }
}

// -----------------------------------------------------------------------------
// Spinner - 1 rotation per second, synced to system time
// -----------------------------------------------------------------------------

/**
 * Get spinner rotation in degrees based on milliseconds within current second.
 * 0° = top, completes full 360° rotation each second.
 */
function getSpinnerRotation() {
  const msInSecond = Date.now() % 1000;
  return (msInSecond / 1000) * 360;
}

/**
 * Check if cross should be visible (flash at top position).
 * Flash window: first ~80ms of each second.
 */
function shouldShowCross() {
  const msInSecond = Date.now() % 1000;
  return msInSecond < 80;
}

// -----------------------------------------------------------------------------
// Animation loop - runs on both pages for sync
// -----------------------------------------------------------------------------

let animationFrameId = null;

/**
 * Main sync loop - updates clock, spinner, and cross visibility.
 * Call once to start the synchronized animation.
 * Optional onSecondTick: called once per second when cross flashes (for beep, etc.)
 */
function startSyncLoop(options = {}) {
  const {
    clockElement = null,
    spinnerElement = null,
    crossElement = null,
    onSecondTick = null,
  } = options;

  let lastSecondTick = -1;

  function tick() {
    const now = Date.now();
    const currentSecond = Math.floor(now / 1000);

    // Update clock
    updateClock(clockElement);

    // Update spinner rotation
    if (spinnerElement) {
      const rotation = getSpinnerRotation();
      spinnerElement.style.transform = `rotate(${rotation}deg)`;
    }

    // Update cross visibility (flash when spinner at top) + trigger onSecondTick once per second
    if (crossElement) {
      const showCross = shouldShowCross();
      crossElement.style.opacity = showCross ? '1' : '0';
      if (showCross && onSecondTick && currentSecond !== lastSecondTick) {
        lastSecondTick = currentSecond;
        onSecondTick();
      }
    }

    animationFrameId = requestAnimationFrame(tick);
  }

  tick();
}

/**
 * Stop the sync loop
 */
function stopSyncLoop() {
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
    animationFrameId = null;
  }
}
