//showing ip address related class 
// Online C compiler to run C program online
#include <stdio.h>

int main() {
    int i =0,j=0;
    char class;
    printf("Whic class ip address showing likea,A,B,C=");
    scanf("%c",&class);
    switch(class){
        case 'A':
        case 'a':
             {for(i=0;i<256;i++){
                  for(j=0;j<256;j++){
    
                    printf("10.0.%d.%d/8\n",i,j);
                     }
                  printf("\n");
             }
    
        }
    break;

        case 'b':
        case 'B':
                {for(i=0;i<256;i++){
                    for(j=0;j<256;j++){
    
                         printf("135.168.%d.%d/16\n",i,j);
                }
              printf("\n");
         }
    
}
break;
        case 'c':
        case 'C':
                 {for(i=0;i<256;i++){
                         for(j=0;j<256;j++){
    
                                 printf("192.168.%d.%d/24\n",i,j);
                                }
                   printf("\n");
                 }
    
            }
        break;


default :
    {
        printf("Error input");
    }
}
    return 0;
}