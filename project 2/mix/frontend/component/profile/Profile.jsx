import React, { useEffect, useState } from "react";
import {
  Avatar,
  Box,
  Button,
  Card,
  Chip,
  Container,
  IconButton,
  Switch,
  TextField,
  Typography,
  Paper,
  Divider,
} from "@mui/material";
import { styled } from "@mui/system";
import Grid from '@mui/material/Grid';
import { FaCamera, FaEdit, FaSave, FaTimes } from "react-icons/fa";
import AxiosInstance from "../AxiosInstance";
import MultiSelectNormal from "../form/MultiSelectNormal";

const PageWrapper = styled('div')(({ theme }) => ({
  minHeight: '100vh',
  // background: theme.palette.primary.main,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'flex-start',
  padding: theme.spacing(4),
}));

const ProfileAvatar = styled(Avatar)(({ theme }) => ({
  width: 150,
  height: 150,
  position: "relative",
  margin: "0 auto",
  cursor: "pointer",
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
  background: "rgba(0,0,0,0.5)",
  borderRadius: "50%",
  opacity: 0,
  transition: "opacity 0.3s"
});

const StyledCardMain = styled(Card)(({ theme }) => ({
  padding: "24px",
  marginBottom: "24px",
  borderRadius: "12px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  width: "100%",
  background: theme.palette.primary.main,
}));

const StyledCard = styled(Card)(({ theme }) => ({
  padding: "24px",
  marginBottom: "24px",
  borderRadius: "12px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  width: "100%",
  background: 'white',
}));

const Profile = () => {
  const [skill, setSkill] = useState([])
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
    // Add save logic here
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

    const handleSubmit = (event) =>{
      event.preventDefault()
      const email = localStorage.getItem('email')
      const formatted_skill = [];
      
      for (let i = 0; i < userData.skills.length; i++) {//string to index
        skill.map((res)=>{
          if(res.name === userData.skills[i]){
            formatted_skill[i] = res.id
          }
        })
        console.log('to be submit', userData)
      }
      console.log('formatted', formatted_skill)
      console.log('userData', userData)
        AxiosInstance.patch(`profile/${email}/`, 
        { 
          firstName: userData.firstName, 
          lastName: userData.lastName,
          phone: userData.phone,
          location: userData.location,
          role: userData.role, 
          skill: formatted_skill,
        }).then((res)=>{
          console.log('submitted profile put', res.data)
          // console.log('exper' ,userData.experience)
          // console.log('experience' ,id)
          // console.log('id', id) null
          const eduid2 = res.data.edu_id
          const avaid2 = res.data.ava_id
          AxiosInstance.patch(`experience/${res.data.exp_id}/`,
          {
            company: userData.experience[0].company,
            position: userData.experience[0].position, 
            duration: userData.experience[0].duration,
            profile: res.data.id
          }).then((res)=>{
            console.log('submitted experience put', res.data)
            AxiosInstance.patch(`education/${eduid2}/`,
            {
              degree: userData.education[0].degree,
              institution: userData.education[0].institution, 
              year: userData.education[0].year,
              profile: res.data.profile
            }).then((res)=>{
              console.log('submitted education put', res.data)
              console.log('avatar', userData.avatar)
              AxiosInstance.patch(`avatar/${avaid2}/`,
              {
                avatar: userData.avatar,
                profile: res.data.profile
              }).then((res)=>{
                console.log('submitted avatar put', res.data)
                AxiosInstance.patch(`channel/${email}/`,
                {
                  photourl: userData.avatar,
                }).then((res)=>{
                  console.log('submitted channel put', res.data)
                  
                  
                })
                
              })
              
            })
            
          })
        })
      
  }

  useEffect(()=>{
    if(skill.length === 0){
      AxiosInstance.get('skill/').then((res)=>{
        console.log('skill', res.data)
        setSkill(res.data)
      })
    }

    const email = localStorage.getItem('email')
    AxiosInstance.get(`profile/${email}/`).then((res)=>{
      console.log('profile fetch first', res.data)
      if(res.data.is_creatted === true){
        console.log('fetch profile', res.data)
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
        })
        const eduid = res.data.edu_id
        const avaid = res.data.ava_id
        AxiosInstance.get(`experience/${res.data.exp_id}/`).then((res)=>{
          console.log('fetch exp', res.data)
          setUserData(prev => ({
            ...prev,
            experience: [
            {
              company: res.data.company,
              position: res.data.position,
              duration: res.data.duration
            }
            ],
          }))
          AxiosInstance.get(`education/${eduid}/`).then((res)=>{
            console.log('fetch edu', res.data)
            setUserData(prev => ({
              ...prev,
              education: [
              {
                degree: res.data.degree,
                institution: res.data.institution,
                year: res.data.year
              }
              ],
            }))
            AxiosInstance.get(`avatar/${avaid}/`).then((res)=>{
              console.log('fetch ava', res.data)
              setUserData(prev => ({
                ...prev,
                avatar: res.data.avatar,
              }))
              
            })
          })
        })  
      }

      else{
        console.log('to be submit profile', userData)
        const email = localStorage.getItem('email')
        console.log('email', email)
        AxiosInstance.post('profile/', //post 1 profile
          { 
            firstName: userData.firstName, 
            lastName: userData.lastName,
            email: email,
            phone: userData.phone,
            location: userData.location,
            role: userData.role, 
            skill: userData.skills,
            is_creatted: true
        }).then((res)=>{
          console.log('submitted profile post', res.data)
          AxiosInstance.get(`profile/${email}/`)//get 1 profile 
          .then((res)=>{
            console.log('take id', res.data)
            console.log('to be submit exp', userData.experience)
            AxiosInstance.post(`experience/`, //post 1 exp
            {
              company: userData.experience[0].company,
              position: userData.experience[0].position, 
              duration: userData.experience[0].duration,
              profile: res.data.id
            }).then((res)=>{
              console.log('submitted experience post', res.data)
              AxiosInstance.patch(`profile/${email}/`,{ //patch 1 profile
                exp_id: res.data.id
              }).then((res)=>{
                console.log('last exp id', res.data)
                AxiosInstance.post(`education/`, //post 1 edu
                {
                  degree: userData.education[0].degree,
                  institution: userData.education[0].institution, 
                  year: userData.education[0].year,
                  profile: res.data.id
                }).then((res)=>{
                  console.log('submitted education post', res.data)
                  AxiosInstance.patch(`profile/${email}/`,{ //patch 2 profile
                    edu_id: res.data.id
                  }).then((res)=>{
                    console.log('last edu id', res.data)
                    AxiosInstance.post(`avatar/`, //post 1 edu
                    {
                      avatar: userData.avatar,
                      profile: res.data.id
                    }).then((res)=>{
                      console.log('submitted avatar post', res.data)
                      AxiosInstance.patch(`profile/${email}/`,{ //patch 2 profile
                        ava_id: res.data.id
                      }).then((res)=>{
                        console.log('last ava id', res.data)
                        AxiosInstance.post(`channel/`, //post channel
                        {
                          email: email,
                          photourl: userData.avatar
                        }).then((res)=>{
                          console.log('submitted channel post', res.data)
                        })

                      })
                    })
                  })
                })
              })
            })
          })
        })

      }
      
    })
    

    
  },[])

  return (
    <PageWrapper>
    <Container maxWidth="lg">
      <StyledCardMain>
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
                <FaCamera size={24} color="white" />
              </AvatarOverlay>
            </ProfileAvatar>
          </label>
          <Typography variant="h4" mt={2} color="white">
            {userData.email}
          </Typography>
          <Typography variant="subtitle1" color="white">
            {userData.role}
          </Typography>
        </Box>
      
        <StyledCard sx={{ mb: 4 }}>
          <Typography variant="h6" mb={2}>Basic Information</Typography>
          <Grid container spacing={2}>
            <Grid>
              <Typography variant="subtitle2" color="textSecondary">Email</Typography>
              <Typography>{localStorage.getItem('email')}</Typography>
            </Grid>
            <Grid>
              <Typography variant="subtitle2" color="textSecondary">Phone</Typography>
              <Typography>{userData.phone}</Typography>
            </Grid>
            <Grid>
              <Typography variant="subtitle2" color="textSecondary">Location</Typography>
              <Typography>{userData.location}</Typography>
            </Grid>
            <Grid>
              <Typography variant="subtitle2" color="textSecondary">Role</Typography>
              <Typography>{userData.role}</Typography>
            </Grid>
          </Grid>
        </StyledCard>

        <Grid container spacing={4}>
          <Grid>
            <StyledCard>
              <Box display="flex" justifyContent="space-between" mb={2}>
                <Typography variant="h6">Personal Information</Typography>
                <IconButton onClick={handleEdit}>
                  {isEditing ? <FaSave onClick={handleSave} /> : <FaEdit />}
                </IconButton>
              </Box>
              <Grid container spacing={2}>
                {[
                  { label: "First Name", value: "firstName" },
                  { label: "Last Name", value: "lastName" },
                  { label: "Phone", value: "phone" },
                  { label: "Location", value: "location" }
                ].map((field) => (
                  <Grid key={field.value}>
                    <TextField
                      fullWidth
                      label={field.label}
                      value={userData[field.value]}
                      disabled={!isEditing}
                      variant="outlined"
                      onChange={(e) =>
                        setUserData({ ...userData, [field.value]: e.target.value })
                      }
                    />
                  </Grid>
                ))}
              </Grid>
            </StyledCard>
          </Grid>
        </Grid>


        <Grid container spacing={4}>
          <Grid container spacing={2}>
            <Grid>
              {/* <StyledCard>
                <Typography variant="h6" mb={2}>Skills</Typography>
                <Box display="flex" flexWrap="wrap" gap={1}>
                  {userData.skills?.map((skilld) => (
                    <Chip key={skill.find((data) => skilld === data.name)?.id} 
                    label={skilld}
                    variant="outlined" />
                  ))}
                </Box>
              </StyledCard> */}
              <StyledCard>
                <Typography variant="h6" mb={2}>Skills</Typography>
                <Box display="flex" flexWrap="wrap" gap={1}>
                  {userData.skills?.map((skilld, index) => (
                    <Chip key={index} 
                    label={skilld}
                    variant="outlined" />
                  ))}
                </Box>
              </StyledCard>

              <StyledCard>
                <Typography variant="h6" mb={2}>Experience</Typography>
                {userData.experience?.map((exp, index) => (
                  <Box key={index} mb={2}>
                    <Typography variant="subtitle1">{exp.position}</Typography>
                    <Typography variant="body2" color="textSecondary">
                      {exp.company} | {exp.duration}
                    </Typography>
                  </Box>
                ))}
              </StyledCard>

              <StyledCard>
                <Typography variant="h6" mb={2}>Education</Typography>
                {userData.education?.map((edu, index) => (
                  <Box key={index} mb={2}>
                    <Typography variant="subtitle1">{edu.degree}</Typography>
                    <Typography variant="body2" color="textSecondary">
                      {edu.institution} | {edu.year}
                    </Typography>
                  </Box>
                ))}
              </StyledCard>
            </Grid>
          </Grid>

          <Grid container spacing={2}>
            {/* LEFT column */}
            <Grid>
              <StyledCard>    
                <Typography variant="h6" mb={2}>Experience</Typography>
                <Box display="flex" flexDirection="column" gap={2}>
                  {[
                    { label: "Company", key: "company"},
                    { label: "Position", key: "position"},
                    { label: "Duration ", key: "duration"},
                  ].map((field, index) => (
                    <TextField
                      key={field.key + index}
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
              </StyledCard>
            
        
              <StyledCard>    
                <Typography variant="h6" mb={2}>Skills</Typography>
                <Box display="flex" flexDirection="column" gap={2}>
                  <MultiSelectNormal
                    label="Skills"
                    data={skill}
                    disabled={!isEditing}
                    value={userData.skills}
                    onChange={(e) =>
                      setUserData({ ...userData, skills: e.target.value })
                    }
                  />
                </Box>
              </StyledCard>
            
  
            </Grid>

            <Grid>
              <StyledCard>    
                <Typography variant="h6" mb={2}>Education</Typography>
                <Box display="flex" flexDirection="column" gap={2}>
                  {[
                    { label: "Degree", key: "degree"},
                    { label: "Institution", key: "institution"},
                    { label: "Year", key: "year"},
                  ].map((field, index) => (
                    <TextField
                      key={field.key + index}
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
              </StyledCard>

              <StyledCard>    
                <Typography variant="h6" mb={2}>I am sure to change this data</Typography>
                <form onSubmit={handleSubmit}>
                  <Box display="flex" flexDirection="column" gap={2}>
                    <Button variant="contained" fullWidth type='submit'>Change NOW!</Button>
                  </Box>
                </form>
              </StyledCard>

            </Grid>

          </Grid>
            
        </Grid>

     
      </StyledCardMain>
    </Container>
    </PageWrapper>
  );
};

export default Profile;