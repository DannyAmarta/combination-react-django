import React, { useEffect, useState } from "react";
import {
  Avatar,
  Box,
  Button,
  Chip,
  IconButton,
  TextField,
  Typography,
  Fade,
  Zoom,
  Container,
  CircularProgress, // Added for loading state
} from "@mui/material";
import { styled, useTheme } from "@mui/material/styles";
import { FaCamera, FaEdit, FaSave, FaBriefcase, FaGraduationCap, FaTools } from "react-icons/fa";
import AxiosInstance from "../AxiosInstance";
import MultiSelectNormal from "../form/MultiSelectNormal";

// --- CSS/Styled Components (KEPT UNCHANGED) ---
const getContrastColor = (hexColor) => {
  if (!hexColor) return '#000000';
  const hex = hexColor.replace('#', '');
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? '#000000' : '#ffffff';
};

const PageWrapper = styled('div')(({ theme }) => ({
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  padding: theme.spacing(4),
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'radial-gradient(circle at 20% 50%, rgba(120, 119, 198, 0.3), transparent 50%), radial-gradient(circle at 80% 80%, rgba(249, 119, 198, 0.3), transparent 50%)',
    pointerEvents: 'none',
  }
}));

const GlassCard = styled(Box)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.1)',
  backdropFilter: 'blur(20px)',
  WebkitBackdropFilter: 'blur(20px)',
  borderRadius: '24px',
  padding: '28px',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 16px 48px rgba(0, 0, 0, 0.2)',
    background: 'rgba(255, 255, 255, 0.15)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
  },
}));

const ProfileCard = styled(Box)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.15)',
  backdropFilter: 'blur(30px)',
  WebkitBackdropFilter: 'blur(30px)',
  borderRadius: '32px',
  padding: '48px',
  marginBottom: '32px',
  border: '2px solid rgba(255, 255, 255, 0.3)',
  boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '200px',
    background: 'linear-gradient(180deg, rgba(255,255,255,0.1) 0%, transparent 100%)',
    pointerEvents: 'none',
  }
}));

const ProfileAvatar = styled(Avatar)(({ theme }) => ({
  width: 160,
  height: 160,
  margin: "0 auto",
  cursor: "pointer",
  border: '4px solid rgba(255, 255, 255, 0.3)',
  boxShadow: '0 12px 40px rgba(0, 0, 0, 0.3)',
  transition: 'all 0.3s ease',
  position: 'relative',
  "&:hover": {
    transform: 'scale(1.05)',
    boxShadow: '0 16px 60px rgba(0, 0, 0, 0.4)',
  },
  "&:hover .overlay": {
    opacity: 1
  }
}));

const AvatarOverlay = styled(Box)({
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "rgba(0,0,0,0.6)",
  borderRadius: "50%",
  opacity: 0,
  transition: "opacity 0.3s"
});

const StyledTextField = styled(TextField)({
  '& .MuiOutlinedInput-root': {
    background: 'rgba(255, 255, 255, 0.9)',
    borderRadius: '12px',
    transition: 'all 0.3s ease',
    '&:hover': {
      background: 'rgba(255, 255, 255, 1)',
      transform: 'translateY(-2px)',
    },
    '&.Mui-focused': {
      background: 'rgba(255, 255, 255, 1)',
      boxShadow: '0 4px 20px rgba(102, 126, 234, 0.3)',
    },
  },
  '& .MuiInputLabel-root': {
    color: 'rgba(0, 0, 0, 0.7)',
  },
});

const StyledChip = styled(Chip)({
  background: 'rgba(255, 255, 255, 0.2)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(255, 255, 255, 0.3)',
  color: 'white',
  fontWeight: 600,
  transition: 'all 0.3s ease',
  '&:hover': {
    background: 'rgba(255, 255, 255, 0.3)',
    transform: 'translateY(-2px)',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
  },
});

const ActionButton = styled(Button)({
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: 'white',
  borderRadius: '16px',
  padding: '14px 32px',
  fontWeight: 700,
  fontSize: '16px',
  textTransform: 'none',
  boxShadow: '0 8px 24px rgba(102, 126, 234, 0.4)',
  transition: 'all 0.3s ease',
  '&:hover': {
    background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
    transform: 'translateY(-4px)',
    boxShadow: '0 12px 32px rgba(102, 126, 234, 0.6)',
  },
});

const SectionIcon = styled(Box)({
  width: '48px',
  height: '48px',
  borderRadius: '16px',
  background: 'rgba(255, 255, 255, 0.2)',
  backdropFilter: 'blur(10px)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: '16px',
  color: 'white',
  fontSize: '24px',
  transition: 'all 0.3s ease',
});

const InfoBox = styled(Box)({
  background: 'rgba(255, 255, 255, 0.1)',
  backdropFilter: 'blur(10px)',
  borderRadius: '16px',
  padding: '20px',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  transition: 'all 0.3s ease',
  '&:hover': {
    background: 'rgba(255, 255, 255, 0.15)',
    transform: 'translateX(4px)',
  },
});
// --- END CSS/Styled Components ---

const Profile = () => {
  const theme = useTheme();
  const [skill, setSkill] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true); // <-- NEW: Loading state for design load
  const [userData, setUserData] = useState({
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phone: "+1 234 567 8900",
    location: "New York, USA",
    role: "Senior Software Engineer",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
    skills: [1],
    experience: [
      {
        company: "Tech Corp",
        position: "Senior Developer",
        duration: "2020 - Present"
      }
    ],
    education: [
      {
        degree: "Masters in Computer Science",
        institution: "Stanford University",
        year: "2019"
      }
    ],
    // NEW: We track this state internally to manage POST vs PATCH
    is_created: false, 
    exp_id: null,
    edu_id: null,
    ava_id: null,
  });

  const handleEdit = () => setIsEditing(!isEditing);
  const handleSave = () => setIsEditing(false);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUserData({ ...userData, avatar: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  // --- REFACTORED: handleSubmit (Save Logic) ---
  const handleSubmit = async (event) => {
    event.preventDefault();
    handleSave(); // Close editing immediately

    const email = localStorage.getItem('email');
    
    // Skill ID Formatting (Cleaned up the logic)
    const formatted_skill_ids = userData.skills.map(skillName => {
        const matchingSkill = skill.find(res => res.name === skillName || res.id === skillName);
        return matchingSkill ? matchingSkill.id : null;
    }).filter(id => id !== null);

    try {
        if (userData.is_created) {
            // --- PATCH (UPDATE) LOGIC - Cleaned with async/await ---
            const patchEmail = await AxiosInstance.patch(`profile/${email}/`, { 
                firstName: userData.firstName, 
                lastName: userData.lastName,
                phone: userData.phone,
                location: userData.location,
                role: userData.role, 
                skill: formatted_skill_ids,
            });

            const experienceData = await AxiosInstance.patch(`experience/${userData.exp_id}/`, {
                company: userData.experience[0].company,
                position: userData.experience[0].position, 
                duration: userData.experience[0].duration,
                profile: patchEmail.data.id
            });

            const educationData = await AxiosInstance.patch(`education/${userData.edu_id}/`, {
                degree: userData.education[0].degree,
                institution: userData.education[0].institution, 
                year: userData.education[0].year,
                profile: experienceData.data.profile
            });

            await AxiosInstance.patch(`avatar/${userData.ava_id}/`, {
                avatar: userData.avatar,
                profile: educationData.data.profile
            });

        } 
        console.log("Profile updated successfully!");
    } catch (error) {
        console.error("Error saving profile data:", error);
        // You might want to show a toast/alert here
    }
  };

  // --- REFACTORED: useEffect (Data Fetching) ---
  useEffect(() => {
    const fetchData = async () => {
      const email = localStorage.getItem('email');
      
      try {
        // 1. Fetch Skill List (Needed for MultiSelect and data mapping)
        if(skill.length === 0){
          const skillResponse = await AxiosInstance.get('skill/');
          setSkill(skillResponse.data);
        }

        // 2. Fetch Profile Data
        const profileResponse = await AxiosInstance.get(`profile/${email}/`);
        const profileData = profileResponse.data;

        // Check if profile exists/is created
        if (profileData.is_creatted) {
          setUserData({
            firstName: profileData.data.firstName,
            lastName: profileData.data.lastName,
            email: email,
            phone: profileData.data.phone,
            location: profileData.data.location,
            role: profileData.data.role,
            avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            skills: profileData.data.skill_name,
            experience: [
              {
                company: "Tech Corp",
                position: "Senior Developer",
                duration: "2020 - Present"
              }
            ],
            education: [
              {
                degree: "Masters in Computer Science",
                institution: "Stanford University",
                year: "2019"
              }
            ],
          });
          const { exp_id, edu_id, ava_id } = profileData;

          // Fetch dependent data concurrently using Promise.all for speed
          const [expRes, eduRes, avaRes] = await Promise.all([
            AxiosInstance.get(`experience/${exp_id}/`),
            AxiosInstance.get(`education/${edu_id}/`),
            AxiosInstance.get(`avatar/${ava_id}/`),
          ]);

          // Set all the data in one go
          setUserData({
            experience: [
              {
                company: expRes.data.company,
                position: expRes.data.position,
                duration: expRes.data.duration
              }
            ],
            education: [
              {
                degree: eduRes.data.degree,
                institution: eduRes.data.institution,
                year: eduRes.data.year
              }
            ],
            avatar: avaRes.data.avatar,
          });
        }
        else{
          // Profile doesn't exist - Create new profile and related data
          console.log("email", email  )
          console.log("skill", skill  )
          try {
            // 1. Create Profile
            console.log("usrdata p, ", userData)
            await AxiosInstance.post('profile/', { 
              firstName: userData.firstName, 
              lastName: userData.lastName,
              email: email,
              phone: userData.phone,
              location: userData.location,
              role: userData.role, 
              skill: userData.skills,
              is_creatted: true
            });

            // 2. Get the newly created profile to get its ID
            const newProfileRes = await AxiosInstance.get(`profile/${email}/`);
            const profileId = newProfileRes.data.id;

            // 3. Create Experience, Education, and Avatar concurrently
            const [expRes, eduRes, avaRes] = await Promise.all([
              AxiosInstance.post('experience/', {
                company: userData.experience[0].company,
                position: userData.experience[0].position, 
                duration: userData.experience[0].duration,
                profile: profileId
              }),
              AxiosInstance.post('education/', {
                degree: userData.education[0].degree,
                institution: userData.education[0].institution, 
                year: userData.education[0].year,
                profile: profileId
              }),
              AxiosInstance.post('avatar/', {
                avatar: userData.avatar,
                profile: profileId
              })
            ]);

            // 4. Update profile with the related IDs in one PATCH call
            await AxiosInstance.patch(`profile/${email}/`, {
              exp_id: expRes.data.id,
              edu_id: eduRes.data.id,
              ava_id: avaRes.data.id
            });

            // 5. Update userData state with the newly created data
            setUserData(prev => ({
              ...prev,
              is_created: true,
              exp_id: expRes.data.id,
              edu_id: eduRes.data.id,
              ava_id: avaRes.data.id
            }));

          } catch (error) {
            console.error("Error creating profile:", error);
            // Optionally show error message to user
          }
        }
        
      } catch (error) {
        // Log errors but still allow the component to render with default data
        console.error("Error fetching data:", error);
      } finally {
        // Crucial: Set loading to false so the UI renders
        setLoading(false);
      }
    };

    fetchData();
  }, []); // Run only once on mount

  // --- JSX RENDER ---
  return (
    <PageWrapper>
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        {loading ? (
          // Show a simple loading indicator while fetching data
          <Box display="flex" justifyContent="center" alignItems="center" height="90vh">
            <CircularProgress size={80} sx={{ color: 'white' }} />
          </Box>
        ) : (
          <Fade in timeout={800}>
            <ProfileCard>
              <Box textAlign="center" mb={4}>
                <input
                  type="file"
                  accept="image/*"
                  id="avatar-upload"
                  style={{ display: "none" }}
                  onChange={handleImageUpload}
                />
                <label htmlFor="avatar-upload">
                  <ProfileAvatar src={userData.avatar} alt={userData.firstName}>
                    <AvatarOverlay className="overlay">
                      <FaCamera size={28} color="white" />
                    </AvatarOverlay>
                  </ProfileAvatar>
                </label>
                <Typography variant="h3" mt={3} sx={{ color: 'white', fontWeight: 700, textShadow: '0 4px 12px rgba(0,0,0,0.3)' }}>
                  {userData.firstName} {userData.lastName}
                </Typography>
                <Typography variant="h6" sx={{ color: 'rgba(255,255,255,0.9)', mt: 1, fontWeight: 500 }}>
                  {userData.role}
                </Typography>
                <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.8)', mt: 0.5 }}>
                  {userData.location}
                </Typography>
              </Box>

              {/* ... The rest of your beautiful design ... */}
              <Box display="flex" flexWrap="wrap" gap={3} mb={4}>
                {[
                  { label: "Email", value: userData.email },
                  { label: "Phone", value: userData.phone },
                  { label: "Location", value: userData.location },
                  { label: "Role", value: userData.role }
                ].map((item, index) => (
                  <Zoom in timeout={1000 + index * 100} key={index}>
                    <InfoBox sx={{ flex: '1 1 200px' }}>
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)', fontWeight: 600, textTransform: 'uppercase' }}>
                        {item.label}
                      </Typography>
                      <Typography variant="body1" sx={{ color: 'white', fontWeight: 600, mt: 0.5 }}>
                        {item.value}
                      </Typography>
                    </InfoBox>
                  </Zoom>
                ))}
              </Box>

              <Box display="flex" flexDirection={{ xs: 'column', md: 'row' }} gap={3}>
                <Box flex={1} display="flex" flexDirection="column" gap={3}>
                  <Zoom in timeout={1200}>
                    <GlassCard>
                      <Box display="flex" alignItems="center" justifyContent="space-between" mb={3}>
                        <Box display="flex" alignItems="center" gap={2}>
                          <SectionIcon><FaEdit /></SectionIcon>
                          <Typography variant="h5" sx={{ color: 'white', fontWeight: 700 }}>Personal Info</Typography>
                        </Box>
                        <IconButton 
                          onClick={handleEdit}
                          sx={{ 
                            background: 'rgba(255,255,255,0.2)', 
                            color: 'white',
                            '&:hover': { background: 'rgba(255,255,255,0.3)' }
                          }}
                        >
                          {isEditing ? <FaSave /> : <FaEdit />}
                        </IconButton>
                      </Box>
                      <Box display="flex" flexWrap="wrap" gap={2}>
                        {[{ label: "First Name", value: "firstName" }, { label: "Last Name", value: "lastName" }, { label: "Phone", value: "phone" }, { label: "Location", value: "location" }]
                          .map((field) => (
                            <StyledTextField
                              key={field.value}
                              fullWidth
                              label={field.label}
                              value={userData[field.value]}
                              disabled={!isEditing}
                              variant="outlined"
                              onChange={(e) =>
                                setUserData({ ...userData, [field.value]: e.target.value })
                              }
                            />
                        ))}
                      </Box>
                    </GlassCard>
                  </Zoom>

                  <Zoom in timeout={1400}>
                    <GlassCard>
                      <Box display="flex" alignItems="center" gap={2} mb={3}>
                        <SectionIcon><FaTools /></SectionIcon>
                        <Typography variant="h5" sx={{ color: 'white', fontWeight: 700 }}>Skills</Typography>
                      </Box>
                      <Box display="flex" flexWrap="wrap" gap={1.5}>
                        {userData.skills?.map((skilld, index) => (
                          <StyledChip key={index} label={skilld} />
                        ))}
                      </Box>
                      {isEditing && (
                        <Box mt={3}>
                          <MultiSelectNormal
                            label="Edit Skills"
                            data={skill}
                            disabled={!isEditing}
                            value={userData.skills}
                            onChange={(e) =>
                              setUserData({ ...userData, skills: e.target.value })
                            }
                          />
                        </Box>
                      )}
                    </GlassCard>
                  </Zoom>
                </Box>

                <Box flex={1} display="flex" flexDirection="column" gap={3}>
                  <Zoom in timeout={1300}>
                    <GlassCard>
                      <Box display="flex" alignItems="center" gap={2} mb={3}>
                        <SectionIcon><FaBriefcase /></SectionIcon>
                        <Typography variant="h5" sx={{ color: 'white', fontWeight: 700 }}>Experience</Typography>
                      </Box>
                      {!isEditing ? (
                        <InfoBox>
                          <Typography variant="h6" sx={{ color: 'white', fontWeight: 600 }}>{userData.experience[0].position}</Typography>
                          <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.8)', mt: 1 }}>{userData.experience[0].company}</Typography>
                          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.6)', mt: 0.5 }}>{userData.experience[0].duration}</Typography>
                        </InfoBox>
                      ) : (
                        <Box display="flex" flexDirection="column" gap={2}>
                          {[{ label: "Company", key: "company"}, { label: "Position", key: "position"}, { label: "Duration", key: "duration"}]
                            .map((field) => (
                              <StyledTextField
                                key={field.key}
                                fullWidth
                                label={field.label}
                                value={userData.experience[0][field.key]}
                                disabled={!isEditing}
                                variant="outlined"
                                onChange={(e) => {
                                  const updatedExperience = [...userData.experience];
                                  updatedExperience[0][field.key] = e.target.value;
                                  setUserData({ ...userData, experience: updatedExperience });
                                }}
                              />
                          ))}
                        </Box>
                      )}
                    </GlassCard>
                  </Zoom>

                  <Zoom in timeout={1500}>
                    <GlassCard>
                      <Box display="flex" alignItems="center" gap={2} mb={3}>
                        <SectionIcon><FaGraduationCap /></SectionIcon>
                        <Typography variant="h5" sx={{ color: 'white', fontWeight: 700 }}>Education</Typography>
                      </Box>
                      {!isEditing ? (
                        <InfoBox>
                          <Typography variant="h6" sx={{ color: 'white', fontWeight: 600 }}>{userData.education[0].degree}</Typography>
                          <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.8)', mt: 1 }}>{userData.education[0].institution}</Typography>
                          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.6)', mt: 0.5 }}>{userData.education[0].year}</Typography>
                        </InfoBox>
                      ) : (
                        <Box display="flex" flexDirection="column" gap={2}>
                          {[{ label: "Degree", key: "degree"}, { label: "Institution", key: "institution"}, { label: "Year", key: "year"}]
                            .map((field) => (
                              <StyledTextField
                                key={field.key}
                                fullWidth
                                label={field.label}
                                value={userData.education[0][field.key]}
                                disabled={!isEditing}
                                variant="outlined"
                                onChange={(e) => {
                                  const updatedEducation = [...userData.education];
                                  updatedEducation[0][field.key] = e.target.value;
                                  setUserData({ ...userData, education: updatedEducation });
                                }}
                              />
                          ))}
                        </Box>
                      )}
                    </GlassCard>
                  </Zoom>
                </Box>
              </Box>

              {isEditing && (
                <Zoom in timeout={1600}>
                  <Box mt={4} textAlign="center">
                    <form onSubmit={handleSubmit}>
                      <ActionButton type="submit" size="large">
                        Save All Changes
                      </ActionButton>
                    </form>
                  </Box>
                </Zoom>
              )}
            </ProfileCard>
          </Fade>
        )}
      </Container>
    </PageWrapper>
  );
};

export default Profile;