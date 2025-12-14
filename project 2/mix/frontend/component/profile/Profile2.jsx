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
  Container
} from "@mui/material";
import { styled, useTheme } from "@mui/material/styles";
import { FaCamera, FaEdit, FaSave, FaBriefcase, FaGraduationCap, FaTools } from "react-icons/fa";
import AxiosInstance from "../AxiosInstance";
import MultiSelectNormal from "../form/MultiSelectNormal";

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

const Profile = () => {
  const theme = useTheme();
  const [skill, setSkill] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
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
  });

  const handleEdit = () => setIsEditing(!isEditing);

  const handleSave = () => {
    setIsEditing(false);
  };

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

  const handleSubmit = (event) => {
    event.preventDefault();
    const email = localStorage.getItem('email');
    const formatted_skill = [];
    
    for (let i = 0; i < userData.skills.length; i++) {
      skill.map((res) => {
        if(res.name === userData.skills[i]){
          formatted_skill[i] = res.id
        }
      })
    }
    
    AxiosInstance.patch(`profile/${email}/`, 
    { 
      firstName: userData.firstName, 
      lastName: userData.lastName,
      phone: userData.phone,
      location: userData.location,
      role: userData.role, 
      skill: formatted_skill,
    }).then((res) => {
      const eduid2 = res.data.edu_id;
      const avaid2 = res.data.ava_id;
      AxiosInstance.patch(`experience/${res.data.exp_id}/`,
      {
        company: userData.experience[0].company,
        position: userData.experience[0].position, 
        duration: userData.experience[0].duration,
        profile: res.data.id
      }).then((res) => {
        AxiosInstance.patch(`education/${eduid2}/`,
        {
          degree: userData.education[0].degree,
          institution: userData.education[0].institution, 
          year: userData.education[0].year,
          profile: res.data.profile
        }).then((res) => {
          AxiosInstance.patch(`avatar/${avaid2}/`,
          {
            avatar: userData.avatar,
            profile: res.data.profile
          });
        });
      });
    });
  };

  useEffect(() => {
    if(skill.length === 0){
      AxiosInstance.get('skill/').then((res) => {
        setSkill(res.data);
      });
    }

    const email = localStorage.getItem('email');
    AxiosInstance.get(`profile/${email}/`).then((res) => {
      if(res.data.is_creatted === true){
        setUserData({
          firstName: res.data.firstName,
          lastName: res.data.lastName,
          email: email,
          phone: res.data.phone,
          location: res.data.location,
          role: res.data.role,
          avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
          skills: res.data.skill_name,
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
        const eduid = res.data.edu_id;
        const avaid = res.data.ava_id;
        AxiosInstance.get(`experience/${res.data.exp_id}/`).then((res) => {
          setUserData(prev => ({
            ...prev,
            experience: [
              {
                company: res.data.company,
                position: res.data.position,
                duration: res.data.duration
              }
            ],
          }));
          AxiosInstance.get(`education/${eduid}/`).then((res) => {
            setUserData(prev => ({
              ...prev,
              education: [
                {
                  degree: res.data.degree,
                  institution: res.data.institution,
                  year: res.data.year
                }
              ],
            }));
            AxiosInstance.get(`avatar/${avaid}/`).then((res) => {
              setUserData(prev => ({
                ...prev,
                avatar: res.data.avatar,
              }));
            });
          });
        });  
      } else {
        AxiosInstance.post('profile/',
          { 
            firstName: userData.firstName, 
            lastName: userData.lastName,
            email: email,
            phone: userData.phone,
            location: userData.location,
            role: userData.role, 
            skill: userData.skills,
            is_creatted: true
        }).then((res) => {
          AxiosInstance.get(`profile/${email}/`).then((res) => {
            AxiosInstance.post(`experience/`,
            {
              company: userData.experience[0].company,
              position: userData.experience[0].position, 
              duration: userData.experience[0].duration,
              profile: res.data.id
            }).then((res) => {
              AxiosInstance.patch(`profile/${email}/`,{
                exp_id: res.data.id
              }).then((res) => {
                AxiosInstance.post(`education/`,
                {
                  degree: userData.education[0].degree,
                  institution: userData.education[0].institution, 
                  year: userData.education[0].year,
                  profile: res.data.id
                }).then((res) => {
                  AxiosInstance.patch(`profile/${email}/`,{
                    edu_id: res.data.id
                  }).then((res) => {
                    AxiosInstance.post(`avatar/`,
                    {
                      avatar: userData.avatar,
                      profile: res.data.id
                    }).then((res) => {
                      AxiosInstance.patch(`profile/${email}/`,{
                        ava_id: res.data.id
                      });
                    });
                  });
                });
              });
            });
          });
        });
      }
    });
  }, []);

  return (
    <PageWrapper>
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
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

            {/* Flex container for info boxes */}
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

            {/* Flex container for two main columns */}
            <Box display="flex" flexDirection={{ xs: 'column', md: 'row' }} gap={3}>
              <Box flex={1} display="flex" flexDirection="column" gap={3}>
                {/* Personal Info */}
                <Zoom in timeout={1200}>
                  <GlassCard>
                    <Box display="flex" alignItems="center" justifyContent="space-between" mb={3}>
                      <Box display="flex" alignItems="center" gap={2}>
                        <SectionIcon>
                          <FaEdit />
                        </SectionIcon>
                        <Typography variant="h5" sx={{ color: 'white', fontWeight: 700 }}>
                          Personal Info
                        </Typography>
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

                {/* Skills */}
                <Zoom in timeout={1400}>
                  <GlassCard>
                    <Box display="flex" alignItems="center" gap={2} mb={3}>
                      <SectionIcon>
                        <FaTools />
                      </SectionIcon>
                      <Typography variant="h5" sx={{ color: 'white', fontWeight: 700 }}>
                        Skills
                      </Typography>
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
                {/* Experience */}
                <Zoom in timeout={1300}>
                  <GlassCard>
                    <Box display="flex" alignItems="center" gap={2} mb={3}>
                      <SectionIcon>
                        <FaBriefcase />
                      </SectionIcon>
                      <Typography variant="h5" sx={{ color: 'white', fontWeight: 700 }}>
                        Experience
                      </Typography>
                    </Box>
                    {!isEditing ? (
                      <InfoBox>
                        <Typography variant="h6" sx={{ color: 'white', fontWeight: 600 }}>
                          {userData.experience[0].position}
                        </Typography>
                        <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.8)', mt: 1 }}>
                          {userData.experience[0].company}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.6)', mt: 0.5 }}>
                          {userData.experience[0].duration}
                        </Typography>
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

                {/* Education */}
                <Zoom in timeout={1500}>
                  <GlassCard>
                    <Box display="flex" alignItems="center" gap={2} mb={3}>
                      <SectionIcon>
                        <FaGraduationCap />
                      </SectionIcon>
                      <Typography variant="h5" sx={{ color: 'white', fontWeight: 700 }}>
                        Education
                      </Typography>
                    </Box>
                    {!isEditing ? (
                      <InfoBox>
                        <Typography variant="h6" sx={{ color: 'white', fontWeight: 600 }}>
                          {userData.education[0].degree}
                        </Typography>
                        <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.8)', mt: 1 }}>
                          {userData.education[0].institution}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.6)', mt: 0.5 }}>
                          {userData.education[0].year}
                        </Typography>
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
      </Container>
    </PageWrapper>
  );
};

export default Profile;
