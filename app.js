/**
 * [ Result ]
 * 0번 vs 1번 : 2025-08-22T14:28:00.000Z ~ 2025-08-22T15:54:00.000Z
 * 2번 vs 3번 : 2025-08-22T16:55:00.000Z ~ 2025-08-22T18:55:00.000Z
 * 2번 vs 4번 : 2025-08-22T19:50:00.000Z ~ 2025-08-22T21:46:00.000Z
 */

/**
 * 주어진 입력값
 */
const inputJson = [
    ["2025-08-22T13:43:00.000Z", "2025-08-22T15:54:00.000Z"],
    ["2025-08-22T14:28:00.000Z", "2025-08-22T16:03:00.000Z"],
    ["2025-08-22T16:15:00.000Z", "2025-08-22T21:48:00.000Z"],
    ["2025-08-22T16:55:00.000Z", "2025-08-22T18:55:00.000Z"],
    ["2025-08-22T19:50:00.000Z", "2025-08-22T21:46:00.000Z"]
];

const scheduling = () => {

    /**
     * 입력값 길이 == 5 ( 0 ~ 4 )
     */
    const len = inputJson.length;

    /**
     * 기준 날짜 loop ( 0 ~ 3 )
     * 4번 인덱스는 이미 앞에서 비교 완료했기 때문에 len-1
     */
    for (let i = 0; i < len-1; i++) {

        /**
         * 비교 날짜의 시작일, 종료일을 Date 형식으로 바꿔서 변수에 할당
         */
        const xStartTime = new Date(inputJson[i][0]);
        const xEndTime = new Date(inputJson[i][1]);

        /**
         * 비교 날짜 loop ( 1 ~ 4 )
         * 기준 날짜끼리 비교할 이유는 없기 때문에 i + 1
         */
        for (let j = i+1; j < len; j++) {

            /**
             * 비교 날짜의 시작일, 종료일을 Date 형식으로 바꿔서 변수에 할당
             */
            const yStartTime = new Date(inputJson[j][0]);
            const yEndTime = new Date(inputJson[j][1]);

            /**
             * Math 함수를 통해 기준 날짜와 비교날짜의 시작일 중 늦은 날짜(max)를 선택
             * Math 함수를 통해 기준 날짜와 비교날짜의 종료일 중 빠른 날짜(min)를 선택
             *
             * Math 사용을 위해 Number로 형변환 (timestamp)
             * 비교후 Date로 형변환
             */
            const sTime = new Date(Math.max(Number(xStartTime), Number(yStartTime)));
            const eTime = new Date(Math.min(Number(xEndTime), Number(yEndTime)));

            /**
             * 위에서 선택한 시작일과 종료일을 비교
             * 시작일이 종료일보다 같거나 늦은 날짜인 경우 겹치지 않음
             * 그 외, 시작일이 종료일보다 빠른 날짜인 경우 겹치는 상태
             * .toISOString()으로 정해진 형태로 날짜 출력
             */
            if (sTime < eTime) {

                console.log(`${i}번 vs ${j}번 : ${sTime.toISOString()} ~ ${eTime.toISOString()}`);
            }
        }
    }
};

/**
 * run ( node app.js )
 */
scheduling();

