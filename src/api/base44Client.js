const USER_STORAGE_KEY = 'theory_craft_user';

const hasWindow = typeof window !== 'undefined';

const readJson = (key) => {
  if (!hasWindow) {
    return null;
  }

  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const writeJson = (key, value) => {
  if (!hasWindow) {
    return;
  }

  window.localStorage.setItem(key, JSON.stringify(value));
};

const removeItem = (key) => {
  if (!hasWindow) {
    return;
  }

  window.localStorage.removeItem(key);
};

export const base44 = {
  auth: {
    async me() {
      const user = readJson(USER_STORAGE_KEY);
      if (!user) {
        const error = new Error('Not authenticated');
        error.status = 401;
        throw error;
      }
      return user;
    },

    logout(redirectUrl) {
      removeItem(USER_STORAGE_KEY);
      removeItem('token');
      removeItem('base44_access_token');

      if (redirectUrl && hasWindow) {
        window.location.href = redirectUrl;
      }
    },

    redirectToLogin(redirectUrl) {
      if (redirectUrl && hasWindow) {
        window.location.href = redirectUrl;
      }
    },

    setLocalUser(user) {
      if (user) {
        writeJson(USER_STORAGE_KEY, user);
      } else {
        removeItem(USER_STORAGE_KEY);
      }
    }
  }
};
