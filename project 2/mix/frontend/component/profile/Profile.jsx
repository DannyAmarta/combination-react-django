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

const StyledCard = styled(Card)({
  padding: "24px",
  marginBottom: "24px",
  borderRadius: "12px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  width: "100%"
});

const Profile = () => {
  const [editted, setEditted] = useState(false)
  const [skill, setSkill] = useState(null)
  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState({
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phone: "+1 234 567 8900",
    location: "New York, USA",
    role: "Senior Software Engineer",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
    skills: [],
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
      const token2 = localStorage.getItem('Bearer')
      const formatted_skill = [];
  
      
      if(editted){
        // for (let i = 0; i < userData.skills.length; i++) {
          //   formatted_skill[i] = userData.skills[i].value;
          // } index to string
        for (let i = 0; i < userData.skills.length; i++) {//string to index
          skill.map((res)=>{
            if(res.name === userData.skills[i]){
              formatted_skill[i] = res.id
            }
         })
        }
        console.log('formatted', formatted_skill)
        console.log('userData', userData)
          AxiosInstance.patch(`profile/${token2}`, 
          {
            firstName: userData.firstName, 
            lastName: userData.lastName,
            email: userData.email,
            phone: userData.phone,
            location: userData.phone,
            role: userData.role, 
            skill: formatted_skill,
          }).then((res)=>{
            console.log('submitted profile put', res.data)
            setTimeout(()=>{
               console.log('submitted profile put', res.data)
             },15000)
          })
      }
      else{
        AxiosInstance.post('profile/', 
          {
            firstName: userData.firstName, 
            lastName: userData.lastName,
            email: userData.email,
            phone: userData.phone,
            location: userData.phone,
            role: userData.role, 
            skill: userData.skills,
            token: token2
        }).then((res)=>{
          console.log('submitted profile post', res.data)
           
        })
      }
     
  }

  useEffect(()=>{
    if(skill === null){
      AxiosInstance.get('skill/').then((res)=>{
        console.log('skill', res.data)
        setSkill(res.data)
      })
    }

    const token = localStorage.getItem('Bearer')
    token ? AxiosInstance.get(`profile/${token}`).then((res)=>{
      if(res.data.token !== ""){
        setEditted(true)
        console.log('read profile', res.data)
        setUserData({
          firstName: res.data.firstName,
          lastName: res.data.lastName,
          email: res.data.email,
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

      }
    }): null
  },[])

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <StyledCard>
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
          <Typography variant="h4" mt={2}>
            {userData.firstName} {userData.lastName}
          </Typography>
          <Typography variant="subtitle1" color="textSecondary">
            {userData.role}
          </Typography>
        </Box>

        <StyledCard sx={{ mb: 4 }}>
          <Typography variant="h6" mb={2}>Basic Information</Typography>
          <Grid container spacing={2}>
            <Grid>
              <Typography variant="subtitle2" color="textSecondary">Email</Typography>
              <Typography>{userData.email}</Typography>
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
                  { label: "Email", value: "email" },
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
              <StyledCard>
                <Typography variant="h6" mb={2}>Skills</Typography>
                <Box display="flex" flexWrap="wrap" gap={1}>
                  {userData.skills?.map((skilld) => (
                    <Chip key={skill.find((data) => skilld === data.name)?.id} 
                    label={skilld}
                    variant="outlined" />
                  ))}
                </Box>
              </StyledCard>

              <StyledCard>
                <Typography variant="h6" mb={2}>Experience</Typography>
                {userData.experience.map((exp, index) => (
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
                {userData.education.map((edu, index) => (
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
                        updatedExperience[0][field.key] = e.target.value;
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

     
      </StyledCard>
    </Container>
  );
};

export default Profile;