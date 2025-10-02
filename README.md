# 🎡 Icebreaker Wheel of Fortune

An interactive web-based icebreaker game designed for training sessions, workshops, and team meetings. Participants spin a virtual wheel to randomly select a topic they'll share about themselves.

![Icebreaker Game](https://img.shields.io/badge/Game-Icebreaker-purple) ![HTML](https://img.shields.io/badge/HTML-5-orange) ![CSS](https://img.shields.io/badge/CSS-3-blue) ![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow)

## 📋 Overview

This project provides a fun, engaging way to break the ice during indoor training sessions, workshops, or team-building activities. Instead of the traditional "tell us about yourself" format, participants spin a colorful wheel that randomly selects one of four topics for them to discuss.

## 🎯 Purpose

Perfect for:
- **Training Sessions** - Help participants get comfortable before diving into content
- **Workshops** - Build rapport among attendees who may not know each other
- **Team Meetings** - Energize the group and foster connections
- **Onboarding** - Welcome new team members in a fun, interactive way
- **Conferences** - Break up long sessions with engaging introductions

## ✨ Features

- 🎨 **Colorful Visual Design** - Eye-catching gradient background with vibrant wheel segments
- 🎵 **Sound Effects** - Authentic "tick-tick-tick" sound that slows down as the wheel stops
- 🎪 **Smooth Animations** - Professional spinning animation with 3-6 full rotations
- 📱 **Responsive Layout** - Works on laptops, tablets, and can be projected on screens
- 🎯 **Four Topics** - Hobby, Travel, Childhood, and Food
- 💡 **Clear Instructions** - Left panel guides participants on what to share

## 🚀 How to Use in Training Sessions

### Setup (5 minutes before session)

1. **Open the game** - Navigate to the `index.html` file in a web browser
2. **Test the wheel** - Give it a spin to ensure sound and animation work properly
3. **Display on screen** - Project onto a large screen or share your screen if virtual
4. **Prepare the room** - Ensure everyone can see the wheel clearly

### During the Session

#### Step 1: Introduction (2 minutes)
Explain to participants:
> "We're going to do a fun icebreaker! Each person will spin the wheel, and it will land on a topic. You'll then introduce yourself by sharing your name, organization, professional background, and something interesting about the topic the wheel selects."

#### Step 2: Demonstrate (1 minute)
- The facilitator goes first to model the activity
- Click "SPIN THE WHEEL!" button
- Wait for the wheel to stop (takes 4 seconds)
- Note the highlighted result at the bottom
- Share your introduction following the format

#### Step 3: Participants Take Turns (3-5 minutes per person)
For each participant:
1. **Spin** - They click the button (facilitator can do this if virtual)
2. **Watch** - Everyone watches the wheel spin with anticipation
3. **Result** - The selected topic appears in a colored box matching the wheel segment
4. **Share** - Participant introduces themselves covering:
   - 📛 Their name
   - 🏢 Their organization
   - 💼 Their professional background
   - 🎯 Something about the selected topic:
     - **Hobby** - A favorite hobby or pastime
     - **Travel** - A memorable travel experience or dream destination
     - **Childhood** - A childhood memory or favorite childhood activity
     - **Food** - A favorite food, recipe, or food-related story

#### Step 4: Keep Energy High
- Encourage applause after each introduction
- Keep time to 2-3 minutes per person
- The facilitator can ask follow-up questions to keep engagement

## 🎮 The Four Topics Explained

| Topic | Color | What to Share |
|-------|-------|---------------|
| **Hobby** | Red | Talk about a hobby you enjoy, how you got into it, or what you love about it |
| **Travel** | Teal | Share a memorable trip, a place you dream of visiting, or a travel story |
| **Childhood** | Blue | Recall a favorite childhood memory, activity, or something that shaped you |
| **Food** | Yellow | Discuss a favorite dish, cooking experience, or food tradition from your culture |

## 💻 Technical Requirements

### Minimum Requirements
- Modern web browser (Chrome, Firefox, Safari, Edge)
- JavaScript enabled
- Audio output (speakers or headphones for sound effects)

### Recommended Setup
- Large screen or projector for in-person sessions
- Screen sharing capability for virtual sessions
- Stable internet connection (if hosting online)

## 📁 File Structure

```
random01/
├── index.html          # Main HTML structure
├── style.css           # All styling and animations
├── script.js           # Game logic and sound effects
└── README.md          # This file
```

## 🎨 Customization

### Change the Topics
Edit the `index.html` file, lines 14-17:
```html
<div class="segment segment1">Your Topic 1</div>
<div class="segment segment2">Your Topic 2</div>
<div class="segment segment3">Your Topic 3</div>
<div class="segment segment4">Your Topic 4</div>
```

And update `script.js`, line 8:
```javascript
this.options = ['Your Topic 1', 'Your Topic 2', 'Your Topic 3', 'Your Topic 4'];
```

### Change the Colors
Edit `style.css`, lines 120-125 (conic-gradient section):
```css
background: conic-gradient(
    #yourcolor1 0deg 90deg,
    #yourcolor2 90deg 180deg,
    #yourcolor3 180deg 270deg,
    #yourcolor4 270deg 360deg
);
```

## 🎓 Facilitator Tips

1. **Time Management** - With 10 participants, allocate 30-40 minutes total
2. **Go First** - Model the behavior you want to see
3. **Be Encouraging** - Some people may be nervous; create a supportive atmosphere
4. **Mix It Up** - If someone gets the same topic as a previous person, they can spin again
5. **Virtual Adaptation** - For online sessions, use screen share and have participants unmute
6. **Follow-Up Questions** - Ask clarifying questions to show interest and engagement
7. **Capture Notes** - Consider having someone note interesting facts about participants

## 🔧 Troubleshooting

### No Sound
- Check if browser allows audio (may need to interact with page first)
- Verify system volume is not muted
- Some browsers block autoplay audio - this is expected on first load

### Wheel Not Spinning
- Ensure JavaScript is enabled in browser
- Check browser console for errors (F12)
- Refresh the page

### Display Issues
- Use a modern browser (Chrome, Firefox, Safari, Edge)
- Try zooming out if wheel appears cut off
- Check browser compatibility

## 📄 License

This project is open source and free to use for educational and training purposes.

## 🤝 Contributing

Feel free to customize this project for your specific training needs! Some ideas:
- Add more topics (requires code modification)
- Change visual theme to match your brand
- Translate instructions to other languages
- Add a timer for sharing time limits

## 📞 Support

For issues or questions about using this icebreaker in your training session, please refer to the troubleshooting section above.

---

**Made with ❤️ for better training sessions and team connections**

*Version 1.0 - October 2025*
