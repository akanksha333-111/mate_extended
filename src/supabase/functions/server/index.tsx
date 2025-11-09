import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import { createClient } from 'npm:@supabase/supabase-js@2';
import * as kv from './kv_store.tsx';

const app = new Hono();

// Middleware
app.use('*', cors());
app.use('*', logger(console.log));

// Initialize Supabase client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
);

// Helper function to generate unique IDs
const generateId = () => crypto.randomUUID();

// Sign Up
app.post('/make-server-fa37b4ac/signup', async (c) => {
  try {
    const { email, password, name } = await c.req.json();

    // Create user in Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });

    if (authError) {
      console.log(`Auth error during signup: ${authError.message}`);
      return c.json({ error: authError.message }, 400);
    }

    // Store user profile
    const userId = authData.user.id;
    await kv.set(`user:${userId}`, {
      id: userId,
      email,
      name,
      createdAt: new Date().toISOString(),
      verified: true
    });

    return c.json({ success: true, userId });
  } catch (error) {
    console.log(`Error in signup: ${error}`);
    return c.json({ error: 'Signup failed' }, 500);
  }
});

// Complete Profile
app.post('/make-server-fa37b4ac/profile/complete', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const profileData = await c.req.json();
    
    // Store profile data
    await kv.set(`profile:${user.id}`, {
      userId: user.id,
      ...profileData,
      updatedAt: new Date().toISOString()
    });

    return c.json({ success: true });
  } catch (error) {
    console.log(`Error completing profile: ${error}`);
    return c.json({ error: 'Failed to complete profile' }, 500);
  }
});

// Get User Profile
app.get('/make-server-fa37b4ac/profile/:userId', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const userId = c.req.param('userId');
    const profile = await kv.get(`profile:${userId}`);

    if (!profile) {
      return c.json({ error: 'Profile not found' }, 404);
    }

    return c.json(profile);
  } catch (error) {
    console.log(`Error getting profile: ${error}`);
    return c.json({ error: 'Failed to get profile' }, 500);
  }
});

// Get Discovery Profiles
app.get('/make-server-fa37b4ac/discover', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    // Get current user profile
    const myProfile = await kv.get(`profile:${user.id}`);
    if (!myProfile) {
      return c.json({ error: 'Profile not found' }, 404);
    }

    // Get all profiles
    const allProfiles = await kv.getByPrefix('profile:');
    
    // Get user's likes, passes, and matches
    const likes = await kv.get(`likes:${user.id}`) || [];
    const passes = await kv.get(`passes:${user.id}`) || [];
    const matches = await kv.get(`matches:${user.id}`) || [];

    const interactedIds = new Set([
      ...likes.map((l: any) => l.userId),
      ...passes.map((p: any) => p.userId),
      ...matches.map((m: any) => m.userId),
      user.id
    ]);

    // Filter profiles based on preferences
    const filtered = allProfiles
      .filter((profile: any) => !interactedIds.has(profile.userId))
      .filter((profile: any) => {
        // Check gender preference
        if (myProfile.genderPreference && myProfile.genderPreference !== 'everyone') {
          return profile.gender === myProfile.genderPreference;
        }
        return true;
      })
      .slice(0, 20); // Limit to 20 profiles

    return c.json(filtered);
  } catch (error) {
    console.log(`Error getting discovery profiles: ${error}`);
    return c.json({ error: 'Failed to get discovery profiles' }, 500);
  }
});

// Like Profile
app.post('/make-server-fa37b4ac/like', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { targetUserId } = await c.req.json();
    
    // Add to likes
    const likes = await kv.get(`likes:${user.id}`) || [];
    likes.push({ userId: targetUserId, timestamp: new Date().toISOString() });
    await kv.set(`likes:${user.id}`, likes);

    // Check if target user has liked back
    const targetLikes = await kv.get(`likes:${targetUserId}`) || [];
    const isMatch = targetLikes.some((like: any) => like.userId === user.id);

    if (isMatch) {
      // Create match for both users
      const matches1 = await kv.get(`matches:${user.id}`) || [];
      matches1.push({ userId: targetUserId, timestamp: new Date().toISOString() });
      await kv.set(`matches:${user.id}`, matches1);

      const matches2 = await kv.get(`matches:${targetUserId}`) || [];
      matches2.push({ userId: user.id, timestamp: new Date().toISOString() });
      await kv.set(`matches:${targetUserId}`, matches2);

      // Create notification for target user
      const notifications = await kv.get(`notifications:${targetUserId}`) || [];
      notifications.push({
        id: generateId(),
        type: 'match',
        fromUserId: user.id,
        timestamp: new Date().toISOString(),
        read: false
      });
      await kv.set(`notifications:${targetUserId}`, notifications);

      return c.json({ match: true, targetUserId });
    }

    return c.json({ match: false });
  } catch (error) {
    console.log(`Error liking profile: ${error}`);
    return c.json({ error: 'Failed to like profile' }, 500);
  }
});

// Pass Profile
app.post('/make-server-fa37b4ac/pass', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { targetUserId } = await c.req.json();
    
    const passes = await kv.get(`passes:${user.id}`) || [];
    passes.push({ userId: targetUserId, timestamp: new Date().toISOString() });
    await kv.set(`passes:${user.id}`, passes);

    return c.json({ success: true });
  } catch (error) {
    console.log(`Error passing profile: ${error}`);
    return c.json({ error: 'Failed to pass profile' }, 500);
  }
});

// Get Matches
app.get('/make-server-fa37b4ac/matches', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const matches = await kv.get(`matches:${user.id}`) || [];
    
    // Get profiles for each match
    const matchProfiles = await Promise.all(
      matches.map(async (match: any) => {
        const profile = await kv.get(`profile:${match.userId}`);
        return { ...profile, matchedAt: match.timestamp };
      })
    );

    return c.json(matchProfiles);
  } catch (error) {
    console.log(`Error getting matches: ${error}`);
    return c.json({ error: 'Failed to get matches' }, 500);
  }
});

// Send Message
app.post('/make-server-fa37b4ac/messages/send', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { recipientId, content } = await c.req.json();
    
    const messageId = generateId();
    const message = {
      id: messageId,
      senderId: user.id,
      recipientId,
      content,
      timestamp: new Date().toISOString(),
      status: 'sent'
    };

    // Store message in both users' chat histories
    const chatKey = [user.id, recipientId].sort().join(':');
    const messages = await kv.get(`chat:${chatKey}`) || [];
    messages.push(message);
    await kv.set(`chat:${chatKey}`, messages);

    // Create notification for recipient
    const notifications = await kv.get(`notifications:${recipientId}`) || [];
    notifications.push({
      id: generateId(),
      type: 'message',
      fromUserId: user.id,
      timestamp: new Date().toISOString(),
      read: false
    });
    await kv.set(`notifications:${recipientId}`, notifications);

    return c.json(message);
  } catch (error) {
    console.log(`Error sending message: ${error}`);
    return c.json({ error: 'Failed to send message' }, 500);
  }
});

// Get Messages
app.get('/make-server-fa37b4ac/messages/:otherUserId', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const otherUserId = c.req.param('otherUserId');
    const chatKey = [user.id, otherUserId].sort().join(':');
    const messages = await kv.get(`chat:${chatKey}`) || [];

    // Mark messages as read
    const updatedMessages = messages.map((msg: any) => {
      if (msg.recipientId === user.id && msg.status !== 'read') {
        return { ...msg, status: 'read' };
      }
      return msg;
    });
    await kv.set(`chat:${chatKey}`, updatedMessages);

    return c.json(updatedMessages);
  } catch (error) {
    console.log(`Error getting messages: ${error}`);
    return c.json({ error: 'Failed to get messages' }, 500);
  }
});

// Unmatch
app.post('/make-server-fa37b4ac/unmatch', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { targetUserId } = await c.req.json();

    // Remove from matches
    const matches = await kv.get(`matches:${user.id}`) || [];
    const filtered = matches.filter((m: any) => m.userId !== targetUserId);
    await kv.set(`matches:${user.id}`, filtered);

    // Remove from other user's matches
    const targetMatches = await kv.get(`matches:${targetUserId}`) || [];
    const targetFiltered = targetMatches.filter((m: any) => m.userId !== user.id);
    await kv.set(`matches:${targetUserId}`, targetFiltered);

    // Delete conversation
    const chatKey = [user.id, targetUserId].sort().join(':');
    await kv.del(`chat:${chatKey}`);

    return c.json({ success: true });
  } catch (error) {
    console.log(`Error unmatching: ${error}`);
    return c.json({ error: 'Failed to unmatch' }, 500);
  }
});

// Block User
app.post('/make-server-fa37b4ac/block', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { targetUserId } = await c.req.json();

    // Add to blocked list
    const blocked = await kv.get(`blocked:${user.id}`) || [];
    blocked.push({ userId: targetUserId, timestamp: new Date().toISOString() });
    await kv.set(`blocked:${user.id}`, blocked);

    // Remove from matches
    const matches = await kv.get(`matches:${user.id}`) || [];
    const filtered = matches.filter((m: any) => m.userId !== targetUserId);
    await kv.set(`matches:${user.id}`, filtered);

    return c.json({ success: true });
  } catch (error) {
    console.log(`Error blocking user: ${error}`);
    return c.json({ error: 'Failed to block user' }, 500);
  }
});

// Report User
app.post('/make-server-fa37b4ac/report', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { targetUserId, reason } = await c.req.json();

    // Store report
    const reports = await kv.get(`reports:${targetUserId}`) || [];
    reports.push({
      reporterId: user.id,
      reason,
      timestamp: new Date().toISOString()
    });
    await kv.set(`reports:${targetUserId}`, reports);

    // Block and unmatch
    const blocked = await kv.get(`blocked:${user.id}`) || [];
    blocked.push({ userId: targetUserId, timestamp: new Date().toISOString() });
    await kv.set(`blocked:${user.id}`, blocked);

    const matches = await kv.get(`matches:${user.id}`) || [];
    const filtered = matches.filter((m: any) => m.userId !== targetUserId);
    await kv.set(`matches:${user.id}`, filtered);

    return c.json({ success: true });
  } catch (error) {
    console.log(`Error reporting user: ${error}`);
    return c.json({ error: 'Failed to report user' }, 500);
  }
});

// Get Notifications
app.get('/make-server-fa37b4ac/notifications', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const notifications = await kv.get(`notifications:${user.id}`) || [];
    return c.json(notifications);
  } catch (error) {
    console.log(`Error getting notifications: ${error}`);
    return c.json({ error: 'Failed to get notifications' }, 500);
  }
});

// Mark Notification as Read
app.post('/make-server-fa37b4ac/notifications/read', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { notificationId } = await c.req.json();
    
    const notifications = await kv.get(`notifications:${user.id}`) || [];
    const updated = notifications.map((n: any) => 
      n.id === notificationId ? { ...n, read: true } : n
    );
    await kv.set(`notifications:${user.id}`, updated);

    return c.json({ success: true });
  } catch (error) {
    console.log(`Error marking notification as read: ${error}`);
    return c.json({ error: 'Failed to mark notification as read' }, 500);
  }
});

// Update Vibe
app.post('/make-server-fa37b4ac/vibe/update', async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: 'Unauthorized' }, 401);
    }

    const { vibe } = await c.req.json();
    
    // Check if vibe was changed in last 24 hours
    const vibeData = await kv.get(`vibe:${user.id}`);
    if (vibeData && vibeData.updatedAt) {
      const lastUpdate = new Date(vibeData.updatedAt);
      const now = new Date();
      const hoursSinceUpdate = (now.getTime() - lastUpdate.getTime()) / (1000 * 60 * 60);
      
      if (hoursSinceUpdate < 24) {
        return c.json({ 
          error: 'You can only change your vibe once every 24 hours',
          hoursRemaining: Math.ceil(24 - hoursSinceUpdate)
        }, 400);
      }
    }

    await kv.set(`vibe:${user.id}`, {
      vibe,
      updatedAt: new Date().toISOString()
    });

    // Update profile with new vibe
    const profile = await kv.get(`profile:${user.id}`);
    if (profile) {
      profile.vibe = vibe;
      await kv.set(`profile:${user.id}`, profile);
    }

    return c.json({ success: true });
  } catch (error) {
    console.log(`Error updating vibe: ${error}`);
    return c.json({ error: 'Failed to update vibe' }, 500);
  }
});

Deno.serve(app.fetch);
