import styled from "styled-components";

export const Container = styled.div`
  background: #004C99;
  border-radius: 10px;
  padding: 16px;
  width: 100%;
  
  border: 2px solid #004C99; 
  color: white;

  display: flex;
  align-items: center;    

   & + div {
        margin-top: 8px;
      }

  
    
input {
  flex: 1;
  background: transparent;
  border: 0;
  color: white;

      &::placeholder {
        color: white; 
      }

     
}

svg {
  margin-right: 16px;
}


  `